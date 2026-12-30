/**
 * Kolte Patil Life Republic — Unified Leads CRM & Gmail Backfill (Google Apps Script)
 *
 * Capabilities:
 * 1. Real-time Webhook Receiver (`doPost`): Receives every lead directly from Cloudflare `/api/leads`.
 * 2. Historical + Scheduled Gmail Sync (`syncPastLeadsFromGmail`): Scans FormSubmit / Web3Forms emails
 *    already delivered to your Gmail inbox and backfills every past lead with deduplication.
 * 3. Token-Gated Export API (`doGet`): Returns JSON or CSV when called with `?token=<WEBHOOK_SECRET>&format=csv`.
 *
 * Setup (works BOTH inside Google Sheets -> Extensions -> Apps Script AND as a standalone script at script.google.com):
 * 1. If using a standalone script with an existing Sheet, paste your Sheet ID/URL into `TARGET_SPREADSHEET_ID` below (otherwise it auto-creates "Life Republic Leads CRM").
 * 2. Run `setupLeadsCrm()` once (authorize Gmail & Spreadsheet permissions).
 * 3. Deploy -> New deployment (or Manage deployments -> Edit -> New version) -> Web app -> Execute as "Me", Who has access "Anyone" -> copy `/exec` URL.
 * 4. Run `showCredentialsInLog()` in Apps Script (View -> Execution log) to copy your `WEBHOOK_SECRET` and Google Sheet URL.
 * 5. Set `GOOGLE_APPS_SCRIPT_WEBHOOK_URL` and `GOOGLE_APPS_SCRIPT_SECRET` in Cloudflare Pages secrets.
 * 6. Run `syncPastLeadsFromGmail()` (or use the "Life Republic CRM" menu in Google Sheets) to import all past email leads.
 */

// Optional: paste your Google Sheet ID or full URL (docs.google.com/spreadsheets/d/<ID>/edit) when running standalone.
// Supports BOTH "Unified Leads CRM" workbooks (`Deals` + `Activity Log` tabs) AND simple `Leads` sheets.
const TARGET_SPREADSHEET_ID = '';
const DEFAULT_SPREADSHEET_TITLE = 'Kolte Patil Life Republic — Unified Leads CRM';
const SHEET_NAME = 'Leads';
const DEALS_SHEET_NAME = 'Deals';
const ACTIVITY_SHEET_NAME = 'Activity Log';
const REP_ROSTER_SHEET_NAME = 'Rep Roster';
const LOG_SHEET_NAME = 'Sync Log';
const PROP_SECRET = 'WEBHOOK_SECRET';
const PROP_SPREADSHEET_ID = 'SPREADSHEET_ID';
const PROP_BACKFILL_OFFSET = 'GMAIL_BACKFILL_OFFSET';

const LEAD_HEADERS = [
  'Lead UID',
  'Timestamp (IST)',
  'Full Name',
  'Phone',
  'Email',
  'Cluster / Project',
  'Configuration',
  'Inquiry Type',
  'Source',
  'Page URL',
  'Message',
  'Channel',
  'Status',
  'Notes',
];

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Life Republic CRM')
    .addItem('1. Full Setup + Gmail Import + Hourly Sync', 'setupLeadsCrm')
    .addItem('2. Import Historical Leads from Gmail', 'syncPastLeadsFromGmail')
    .addItem('3. Reset Gmail Scan Cursor (Re-scan All)', 'resetGmailScanCursor')
    .addItem('4. Enable Hourly Gmail Backup Trigger', 'installHourlyGmailSyncTrigger')
    .addItem('5. Show Webhook Secret (Execution Log)', 'showCredentialsInLog')
    .addItem('6. Set Custom Webhook Secret', 'promptSetWebhookSecret')
    .addToUi();
}

function configureWebhookSecret(newSecret) {
  const cleaned = String(newSecret || '').trim();
  if (cleaned.length < 16) {
    throw new Error('Webhook secret must be at least 16 characters.');
  }
  PropertiesService.getScriptProperties().setProperty(PROP_SECRET, cleaned);
  appendSyncLog_('configureWebhookSecret', 'Updated custom WEBHOOK_SECRET (' + cleaned.length + ' chars)');
  Logger.log('Updated GOOGLE_APPS_SCRIPT_SECRET cleanly.');
  return true;
}

function promptSetWebhookSecret() {
  const ui = SpreadsheetApp.getUi();
  const res = ui.prompt(
    'Set Cloudflare Webhook Secret',
    'Paste your GOOGLE_APPS_SCRIPT_SECRET (min 16 characters):',
    ui.ButtonSet.OK_CANCEL
  );
  if (res.getSelectedButton() !== ui.Button.OK) return;
  try {
    configureWebhookSecret(res.getResponseText());
    ui.alert('Webhook secret saved to ScriptProperties.');
  } catch (err) {
    ui.alert('Error: ' + err.message);
  }
}

function generateSecureToken_() {
  return (
    'lr_gas_' +
    Utilities.getUuid().replace(/-/g, '') +
    Utilities.getUuid().replace(/-/g, '').slice(0, 12)
  );
}

function getOrCreateWebhookSecret_() {
  const props = PropertiesService.getScriptProperties();
  let secret = props.getProperty(PROP_SECRET);
  if (!secret) {
    secret = generateSecureToken_();
    props.setProperty(PROP_SECRET, secret);
  }
  return secret;
}

function extractSpreadsheetId_(raw) {
  const value = String(raw || '').trim();
  if (!value) return '';
  const match = value.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return match ? match[1] : value;
}

function getSpreadsheet_() {
  const configuredId = extractSpreadsheetId_(TARGET_SPREADSHEET_ID);
  const props = PropertiesService.getScriptProperties();

  if (configuredId) {
    props.setProperty(PROP_SPREADSHEET_ID, configuredId);
    return SpreadsheetApp.openById(configuredId);
  }

  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) {
    return active;
  }

  const savedId = extractSpreadsheetId_(props.getProperty(PROP_SPREADSHEET_ID));
  if (savedId) {
    return SpreadsheetApp.openById(savedId);
  }

  const created = SpreadsheetApp.create(DEFAULT_SPREADSHEET_TITLE);
  props.setProperty(PROP_SPREADSHEET_ID, created.getId());
  return created;
}

function getOrCreateLeadsSheet_() {
  const ss = getSpreadsheet_();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(LEAD_HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, LEAD_HEADERS.length);
    headerRange
      .setFontWeight('bold')
      .setBackground('#151822')
      .setFontColor('#FFFFFF')
      .setHorizontalAlignment('left');
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, LEAD_HEADERS.length).createFilter();

    // Format Phone & Lead UID columns as Plain Text so numbers never lose precision
    sheet.getRange('A:A').setNumberFormat('@');
    sheet.getRange('D:D').setNumberFormat('@');

    // Status dropdown validation on column M (index 13)
    const statusRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['New', 'Contacted', 'Site Visit Scheduled', 'Visited', 'Negotiation', 'Booked', 'Not Interested'], true)
      .setAllowInvalid(true)
      .build();
    sheet.getRange(2, 13, 2000, 1).setDataValidation(statusRule);
  }

  const defaultSheet = ss.getSheetByName('Sheet1');
  if (defaultSheet && defaultSheet.getLastRow() === 0 && ss.getSheets().length > 1) {
    try {
      ss.deleteSheet(defaultSheet);
    } catch (e) {
      // Non-critical if default sheet cannot be removed immediately
    }
  }

  return sheet;
}

function getOrCreateLogSheet_() {
  const ss = getSpreadsheet_();
  let logSheet = ss.getSheetByName(LOG_SHEET_NAME);
  if (!logSheet) {
    logSheet = ss.insertSheet(LOG_SHEET_NAME);
    logSheet.appendRow(['Run Timestamp (IST)', 'Action', 'Details']);
    logSheet.getRange(1, 1, 1, 3).setFontWeight('bold').setBackground('#1F2937').setFontColor('#FFFFFF');
    logSheet.setFrozenRows(1);
  }
  return logSheet;
}

function appendSyncLog_(action, details) {
  try {
    const logSheet = getOrCreateLogSheet_();
    const nowIst = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
    logSheet.appendRow([nowIst, String(action || ''), String(details || '')]);
  } catch (err) {
    Logger.log('Sync log notice: ' + err);
  }
}

function setupLeadsCrm() {
  const ss = getSpreadsheet_();
  const isDeals = isDealsWorkbook_(ss);
  const sheet = getPrimaryCrmSheet_(ss);
  getOrCreateLogSheet_();
  const secret = getOrCreateWebhookSecret_();
  appendSyncLog_('setupLeadsCrm', 'Initialized ' + (isDeals ? 'Deals + Activity Log' : 'Leads') + ' & verified WEBHOOK_SECRET (' + ss.getId() + ')');

  if (!isDeals && sheet.getLastRow() <= 1) {
    PropertiesService.getScriptProperties().deleteProperty(PROP_BACKFILL_OFFSET);
  }
  const importStats = syncPastLeadsFromGmail();
  installHourlyGmailSyncTrigger();

  let webAppUrl = '(Deploy as Web App first under Deploy -> Manage deployments)';
  try {
    const serviceUrl = ScriptApp.getService().getUrl();
    if (serviceUrl) webAppUrl = serviceUrl;
  } catch (e) {}

  Logger.log('GOOGLE_SHEET_URL = ' + ss.getUrl());
  Logger.log('GOOGLE_APPS_SCRIPT_WEBHOOK_URL = ' + webAppUrl);
  Logger.log('GOOGLE_APPS_SCRIPT_SECRET = ' + secret);
  Logger.log('Gmail Import Summary = ' + JSON.stringify(importStats));
  try {
    SpreadsheetApp.getUi().alert(
      'Life Republic CRM Ready',
      'Leads sheet, Sync Log, Gmail historical import (' + importStats.addedCount + ' new leads added), and hourly trigger are active.\n\nOpen Execution log to view your GOOGLE_APPS_SCRIPT_SECRET.',
      SpreadsheetApp.getUi().ButtonSet.OK
    );
  } catch (e) {
    // Headless or standalone execution outside Google Sheets UI
  }
  return importStats;
}

function showCredentialsInLog() {
  const ss = getSpreadsheet_();
  const secret = getOrCreateWebhookSecret_();
  let webAppUrl = '(Deploy as Web App first under Deploy -> New deployment)';
  try {
    const serviceUrl = ScriptApp.getService().getUrl();
    if (serviceUrl) webAppUrl = serviceUrl;
  } catch (e) {}
  Logger.log('GOOGLE_SHEET_URL = ' + ss.getUrl());
  Logger.log('GOOGLE_SHEET_ID = ' + ss.getId());
  Logger.log('GOOGLE_APPS_SCRIPT_WEBHOOK_URL = ' + webAppUrl);
  Logger.log('GOOGLE_APPS_SCRIPT_SECRET = ' + secret);
}

function resetGmailScanCursor() {
  PropertiesService.getScriptProperties().deleteProperty(PROP_BACKFILL_OFFSET);
  appendSyncLog_('resetGmailScanCursor', 'Reset Gmail scan offset to 0');
}

function constantTimeEquals_(a, b) {
  const s1 = String(a || '');
  const s2 = String(b || '');
  if (!s1 || s1.length !== s2.length) return false;
  let diff = 0;
  for (let i = 0; i < s1.length; i++) {
    diff |= s1.charCodeAt(i) ^ s2.charCodeAt(i);
  }
  return diff === 0;
}

function normalizePhoneText_(raw) {
  return String(raw || '').replace(/\D+/g, '');
}

function normalizePhoneKey_(raw) {
  const digits = String(raw || '').replace(/\D+/g, '');
  if (digits.length >= 10) return digits.slice(-10);
  return digits;
}

function isDealsWorkbook_(ss) {
  return Boolean(ss && ss.getSheetByName(DEALS_SHEET_NAME));
}

function getPrimaryCrmSheet_(ss) {
  const deals = ss && ss.getSheetByName(DEALS_SHEET_NAME);
  if (deals) return deals;
  return getOrCreateLeadsSheet_();
}

function getDefaultOwner_(ss) {
  try {
    const roster = ss.getSheetByName(REP_ROSTER_SHEET_NAME);
    if (roster && roster.getLastRow() >= 2) {
      const owner = String(roster.getRange(2, 1).getValue() || '').trim();
      if (owner) return owner;
    }
  } catch (e) {}
  return 'Sales Representative';
}

function normalizeUnitConfigForDeals_(raw) {
  const v = String(raw || '').toLowerCase();
  if (/plot|nora|land|bungalow/i.test(v)) return 'Plot';
  if (/4\s*bhk|4\.5\s*bhk|villa|espada|row\s*house/i.test(v)) return '4BHK';
  if (/3\s*bhk|3\.5\s*bhk/i.test(v)) return '3BHK';
  return '2BHK';
}

function estimateDealValueInr_(unitConfig) {
  if (unitConfig === 'Plot') return 7500000;
  if (unitConfig === '4BHK') return 16500000;
  if (unitConfig === '3BHK') return 11500000;
  return 7900000;
}

function setTargetSpreadsheetId(idOrUrl) {
  const id = extractSpreadsheetId_(idOrUrl);
  if (!id) throw new Error('Valid Google Sheet ID or URL required.');
  PropertiesService.getScriptProperties().setProperty(PROP_SPREADSHEET_ID, id);
  appendSyncLog_('setTargetSpreadsheetId', 'Bound spreadsheet ID: ' + id);
  return id;
}

function parseLeadIsoDate_(rawTimestamp) {
  const s = String(rawTimestamp || '').trim();
  const isoMatch = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoMatch) {
    return new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]));
  }
  const dmyMatch = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (dmyMatch) {
    const a = Number(dmyMatch[1]);
    const b = Number(dmyMatch[2]);
    const monthIdx = b <= 12 ? b - 1 : a - 1;
    const dayNum = b <= 12 ? a : b;
    return new Date(Number(dmyMatch[3]), monthIdx, dayNum);
  }
  const parsed = Date.parse(s);
  if (!isNaN(parsed)) {
    const d = new Date(parsed);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function formatDateYmd_(d) {
  return Utilities.formatDate(d, 'Asia/Kolkata', 'yyyy-MM-dd');
}

function loadExistingKeys_(ssOrSheet) {
  if (ssOrSheet && typeof ssOrSheet.getSheetByName === 'function' && isDealsWorkbook_(ssOrSheet)) {
    const deals = ssOrSheet.getSheetByName(DEALS_SHEET_NAME);
    const activity = ssOrSheet.getSheetByName(ACTIVITY_SHEET_NAME);
    const dealValues = deals.getRange('A:R').getValues();
    let maxDealNum = 0;
    let nextDealRow = 2;
    const seenUids = {};
    const seenPhones = {};
    for (let i = 1; i < dealValues.length; i++) {
      const id = String(dealValues[i][0] || '').trim();
      const name = String(dealValues[i][1] || '').trim();
      if (!id && !name) break;
      nextDealRow = i + 2;
      const numMatch = id.match(/^LR-(\d+)$/i);
      if (numMatch) maxDealNum = Math.max(maxDealNum, Number(numMatch[1]));
      const pk = normalizePhoneKey_(dealValues[i][2]);
      const origDate = dealValues[i][12] instanceof Date ? formatDateYmd_(dealValues[i][12]) : String(dealValues[i][12] || '').slice(0, 10);
      if (pk) seenPhones[pk + '@' + origDate] = true;
      const notes = String(dealValues[i][17] || '');
      const uidMatch = notes.match(/UID:\s*([^\s|;]+)/i);
      if (uidMatch) seenUids[uidMatch[1].trim()] = true;
    }

    let maxActNum = 0;
    let nextActRow = 2;
    if (activity) {
      const actValues = activity.getRange('A:B').getValues();
      for (let j = 1; j < actValues.length; j++) {
        const aid = String(actValues[j][0] || '').trim();
        if (!aid) break;
        nextActRow = j + 2;
        const aMatch = aid.match(/^ACT-(\d+)$/i);
        if (aMatch) maxActNum = Math.max(maxActNum, Number(aMatch[1]));
      }
    }

    return {
      isDeals: true,
      ss: ssOrSheet,
      dealsSheet: deals,
      activitySheet: activity,
      maxDealNum: maxDealNum,
      nextDealRow: nextDealRow,
      maxActNum: maxActNum,
      nextActRow: nextActRow,
      seenUids: seenUids,
      seenPhoneBuckets: seenPhones,
    };
  }

  const sheet = typeof ssOrSheet.getSheetByName === 'function' ? getOrCreateLeadsSheet_() : ssOrSheet;
  const lastRow = sheet.getLastRow();
  const seenUids = {};
  const seenPhoneBuckets = {};
  if (lastRow < 2) return { isDeals: false, sheet: sheet, seenUids: seenUids, seenPhoneBuckets: seenPhoneBuckets };

  const data = sheet.getRange(2, 1, lastRow - 1, 4).getValues();
  for (let i = 0; i < data.length; i++) {
    const uid = String(data[i][0] || '').trim();
    const ts = String(data[i][1] || '').trim();
    const phone = String(data[i][3] || '').trim();
    if (uid) seenUids[uid] = true;
    const pk = normalizePhoneKey_(phone);
    if (pk) {
      seenPhoneBuckets[pk + '@' + ts.slice(0, 16)] = true;
    }
  }
  return { isDeals: false, sheet: sheet, seenUids: seenUids, seenPhoneBuckets: seenPhoneBuckets };
}

function appendLeadRow_(sheetOrState, existingKeys, lead) {
  const uid = String(lead.uid || Utilities.getUuid()).trim();
  const ts = String(lead.timestamp || Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd/MM/yyyy, hh:mm:ss a')).trim();
  const phoneKey = normalizePhoneKey_(lead.phone);

  if (existingKeys.isDeals) {
    const dealDate = parseLeadIsoDate_(ts);
    const dealYmd = formatDateYmd_(dealDate);
    const bucketKey = phoneKey ? phoneKey + '@' + dealYmd : '';
    if (existingKeys.seenUids[uid] || (bucketKey && existingKeys.seenPhoneBuckets[bucketKey])) {
      return false;
    }

    existingKeys.maxDealNum += 1;
    const dealId = 'LR-' + ('000' + existingKeys.maxDealNum).slice(-3);
    const rowNum = existingKeys.nextDealRow;
    existingKeys.nextDealRow += 1;

    const unitConfig = normalizeUnitConfigForDeals_(lead.configuration);
    const dealVal = estimateDealValueInr_(unitConfig);
    const owner = getDefaultOwner_(existingKeys.ss);
    const emailVal = String(lead.email || '').trim();
    const cleanEmail = emailVal && !/^not provided$/i.test(emailVal) ? emailVal : '';
    const sourceLabel = lead.channel === 'Live Website Webhook'
      ? 'Website (' + String(lead.source || 'life-republic.in').trim() + ')'
      : String(lead.source || lead.channel || 'Gmail Backfill').trim();
    const noteText =
      [String(lead.message || '').trim(), String(lead.pageUrl || '').trim(), 'UID: ' + uid]
        .filter(function (part) { return Boolean(part); })
        .join(' | ');

    const dealsSheet = existingKeys.dealsSheet;
    // Write concrete columns only (leave K, L, O, Q empty so ARRAYFORMULAs spill cleanly)
    dealsSheet.getRange(rowNum, 1, 1, 10).setValues([[
      dealId,
      String(lead.name || 'Website Visitor').trim(),
      normalizePhoneText_(lead.phone),
      cleanEmail,
      sourceLabel,
      String(lead.cluster || 'Life Republic').trim(),
      unitConfig,
      'Prospect',
      'No',
      dealVal,
    ]]);
    dealsSheet.getRange(rowNum, 13, 1, 2).setValues([[dealDate, dealDate]]);
    dealsSheet.getRange(rowNum, 16, 1, 1).setValues([[owner]]);
    dealsSheet.getRange(rowNum, 18, 1, 1).setValues([[noteText]]);

    if (existingKeys.activitySheet) {
      existingKeys.maxActNum += 1;
      const actId = 'ACT-' + ('000' + existingKeys.maxActNum).slice(-3);
      const actRow = existingKeys.nextActRow;
      existingKeys.nextActRow += 1;
      const followUp = new Date(dealDate.getTime() + 86400000);
      const outcome = String(lead.cluster || 'Life Republic') + ' ' + unitConfig + ' ' + String(lead.enquiryType || 'Website inquiry') + ' via ' + sourceLabel;
      existingKeys.activitySheet.getRange(actRow, 1, 1, 7).setValues([[
        actId,
        dealId,
        dealDate,
        'Website Form',
        outcome,
        followUp,
        owner,
      ]]);
    }

    existingKeys.seenUids[uid] = true;
    if (bucketKey) existingKeys.seenPhoneBuckets[bucketKey] = true;
    return true;
  }

  const sheet = existingKeys.sheet || sheetOrState;
  const bucketKey = phoneKey ? phoneKey + '@' + ts.slice(0, 16) : '';
  if (existingKeys.seenUids[uid] || (bucketKey && existingKeys.seenPhoneBuckets[bucketKey])) {
    return false;
  }

  sheet.appendRow([
    uid,
    ts,
    String(lead.name || 'Website Visitor').trim(),
    normalizePhoneText_(lead.phone),
    String(lead.email || 'Not Provided').trim(),
    String(lead.cluster || 'Kolte Patil Life Republic').trim(),
    String(lead.configuration || 'Not Specified').trim(),
    String(lead.enquiryType || 'General Inquiry').trim(),
    String(lead.source || 'life-republic.in').trim(),
    String(lead.pageUrl || 'https://life-republic.in').trim(),
    String(lead.message || '').trim(),
    String(lead.channel || 'Webhook').trim(),
    String(lead.status || 'New').trim(),
    '',
  ]);

  existingKeys.seenUids[uid] = true;
  if (bucketKey) existingKeys.seenPhoneBuckets[bucketKey] = true;
  return true;
}

/**
 * Real-time HTTP POST Webhook receiver called by Cloudflare `/api/leads`.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const expectedSecret = PropertiesService.getScriptProperties().getProperty(PROP_SECRET);
    const rawBody = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const payload = JSON.parse(rawBody);
    const suppliedSecret = (e && e.parameter && e.parameter.secret) || payload.secret || '';

    if (!expectedSecret || !constantTimeEquals_(suppliedSecret, expectedSecret)) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'Unauthorized webhook secret' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const ss = getSpreadsheet_();
    const existingKeys = loadExistingKeys_(ss);
    const inserted = appendLeadRow_(ss, existingKeys, {
      uid: payload.leadUid || payload.id || Utilities.getUuid(),
      timestamp: payload.timestamp,
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      cluster: payload.cluster,
      configuration: payload.configuration,
      enquiryType: payload.enquiryType,
      source: payload.source,
      pageUrl: payload.url || payload.pageUrl,
      message: payload.message,
      channel: 'Live Website Webhook',
      status: 'New',
    });

    if (inserted) {
      appendSyncLog_('doPost', 'Inserted live lead: ' + String(payload.name || '') + ' (' + normalizePhoneKey_(payload.phone) + ')');
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true, inserted: inserted }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    appendSyncLog_('doPostError', String(err));
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Token-gated JSON/CSV reader (`?token=<WEBHOOK_SECRET>&action=export&format=csv|json`).
 * Without a valid token, returns only redacted row count telemetry.
 */
function doGet(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = getSpreadsheet_();
    const sheet = getPrimaryCrmSheet_(ss);
    const isDeals = isDealsWorkbook_(ss);
    const colA = sheet.getRange('A:A').getValues();
    let rowCount = 0;
    for (let i = 1; i < colA.length; i++) {
      if (!String(colA[i][0] || '').trim()) break;
      rowCount++;
    }
    const expectedSecret = PropertiesService.getScriptProperties().getProperty(PROP_SECRET);
    const suppliedToken = (e && e.parameter && (e.parameter.token || e.parameter.secret)) || '';
    const action = (e && e.parameter && e.parameter.action) || 'status';

    if (action !== 'export' || !expectedSecret || !constantTimeEquals_(suppliedToken, expectedSecret)) {
      return ContentService.createTextOutput(JSON.stringify({
        ok: true,
        service: 'Kolte Patil Life Republic Google Apps Script CRM',
        mode: isDeals ? 'deals' : 'leads',
        totalLeads: rowCount,
        authorized: false,
      })).setMimeType(ContentService.MimeType.JSON);
    }

    const format = String((e && e.parameter && e.parameter.format) || 'json').toLowerCase();
    const values = sheet.getRange(1, 1, rowCount + 1, sheet.getLastColumn()).getDisplayValues();
    const headers = values[0] || LEAD_HEADERS;
    const rows = values.slice(1);

    if (format === 'csv') {
      const csvLines = values.map(function (row) {
        return row.map(function (cell) {
          const str = String(cell === null || cell === undefined ? '' : cell).replace(/"/g, '""');
          return '"' + str + '"';
        }).join(',');
      });
      return ContentService.createTextOutput(csvLines.join('\r\n'))
        .setMimeType(ContentService.MimeType.CSV);
    }

    const records = rows.map(function (r) {
      const obj = {};
      for (let i = 0; i < headers.length; i++) {
        obj[headers[i]] = String(r[i] || '').replace(/^'/, '');
      }
      return obj;
    });

    return ContentService.createTextOutput(JSON.stringify({
      ok: true,
      mode: isDeals ? 'deals' : 'leads',
      totalLeads: records.length,
      leads: records,
    }, null, 2)).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function stripHtmlTags_(html) {
  return String(html || '')
    .replace(/<tr[^>]*>/gi, '\n')
    .replace(/<\/t[dh]>\s*<t[dh][^>]*>/gi, ' | ')
    .replace(/<t[dh][^>]*>|<\/t[dh]>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s+/g, '\n')
    .trim();
}

function parseFieldFromEmail_(plainText, labels) {
  for (let i = 0; i < labels.length; i++) {
    const escaped = labels[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pipeRe = new RegExp('(?:^|\\n)\\s*(?:\\|\\s*)?' + escaped + '\\s*\\|\\s*([^\\n]+)', 'i');
    const colonRe = new RegExp('(?:^|\\n)\\s*' + escaped + '\\s*:\\s*([^\\n]+)', 'i');
    const m = plainText.match(pipeRe) || plainText.match(colonRe);
    if (m && m[1]) {
      return m[1].replace(/\s*\|\s*$/, '').trim();
    }
  }
  return '';
}

function parseEmailMessageToLead_(msg) {
  const subject = msg.getSubject() || '';
  const body = msg.getPlainBody() || stripHtmlTags_(msg.getBody());
  const combined = subject + '\n' + body;

  const phone =
    parseFieldFromEmail_(combined, ['Mobile Number', 'Phone Number', 'Phone', 'Mobile', 'Contact Number']) ||
    (combined.match(/(?:\+91[\s-]?)?[6-9]\d{9}/) || [''])[0];
  const name =
    parseFieldFromEmail_(combined, ['Applicant Name', 'Full Name', 'Name']) ||
    (subject.match(/(?:NEW LEAD|LEAD):\s*([^-|]+)/i) || ['', ''])[1].trim() ||
    'Email Lead';
  const email = parseFieldFromEmail_(combined, ['Email Address', 'Email']);
  const cluster = parseFieldFromEmail_(combined, ['Interested Cluster', 'Project Interest', 'Cluster', 'Project']) || 'Life Republic Township';
  const configuration = parseFieldFromEmail_(combined, ['Configuration']) || 'Not Specified';
  const enquiryType = parseFieldFromEmail_(combined, ['Inquiry Type', 'Inquiry Category', 'Enquiry Type']) || 'Website Form';
  const message = parseFieldFromEmail_(combined, ['Message', 'Message/Details', 'Customer Message']);
  const source = parseFieldFromEmail_(combined, ['Source', 'Source Touchpoint']) || 'Gmail Backfill';
  const pageUrl = parseFieldFromEmail_(combined, ['Page URL', 'Page Origin URL']) || 'https://life-republic.in';
  const istTimestamp =
    parseFieldFromEmail_(combined, ['Submission Timestamp (IST)', 'Timestamp']) ||
    Utilities.formatDate(msg.getDate(), 'Asia/Kolkata', 'dd/MM/yyyy, hh:mm:ss a');

  // Filter out non-lead FormSubmit activation emails or boilerplate
  if (!phone && !email && /activate form|confirm your email/i.test(combined)) {
    return null;
  }
  if (!phone && !/lead/i.test(subject)) {
    return null;
  }

  return {
    uid: 'gmail_' + msg.getId(),
    timestamp: istTimestamp,
    name: name,
    phone: phone,
    email: email || 'Not Provided',
    cluster: cluster,
    configuration: configuration,
    enquiryType: enquiryType,
    source: source,
    pageUrl: pageUrl,
    message: message || subject,
    channel: 'Gmail Archive Sync',
    status: 'New',
  };
}

/**
 * Imports historical submitted leads from Gmail (FormSubmit & Web3Forms notifications) into Google Sheets.
 * Handles pagination safely across hundreds of email threads without duplicate rows.
 */
function syncPastLeadsFromGmail() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const ss = getSpreadsheet_();
    const existingKeys = loadExistingKeys_(ss);
    const props = PropertiesService.getScriptProperties();
    const startOffset = Number(props.getProperty(PROP_BACKFILL_OFFSET) || 0);
    const batchSize = 100;

    const query = 'in:anywhere (subject:"NEW LEAD:" OR subject:"Lead:" OR from:formsubmit.co OR from:web3forms.com OR (("Life Republic" OR "life-republic.in") ("Mobile Number" OR "Phone Number" OR "Applicant Name" OR "Full Name" OR "Site Visit" OR "Brochure"))) -in:trash';
    const threads = GmailApp.search(query, startOffset, batchSize);

    let scannedMsgs = 0;
    let addedCount = 0;

    for (let t = 0; t < threads.length; t++) {
      const messages = threads[t].getMessages();
      for (let m = 0; m < messages.length; m++) {
        scannedMsgs++;
        const parsedLead = parseEmailMessageToLead_(messages[m]);
        if (parsedLead && appendLeadRow_(ss, existingKeys, parsedLead)) {
          addedCount++;
        }
      }
    }

    if (threads.length === batchSize) {
      props.setProperty(PROP_BACKFILL_OFFSET, String(startOffset + batchSize));
      appendSyncLog_('syncPastLeadsFromGmail', 'Processed batch at offset ' + startOffset + '; scanned ' + scannedMsgs + ' messages, added ' + addedCount + ' leads. Run again for next batch.');
    } else {
      props.deleteProperty(PROP_BACKFILL_OFFSET);
      appendSyncLog_('syncPastLeadsFromGmail', 'Completed scan from offset ' + startOffset + '; scanned ' + scannedMsgs + ' messages, added ' + addedCount + ' new leads.');
    }
    return { threadsFound: threads.length, scannedMsgs: scannedMsgs, addedCount: addedCount, hasMore: threads.length === batchSize };
  } finally {
    lock.releaseLock();
  }
}

function installHourlyGmailSyncTrigger() {
  const existing = ScriptApp.getProjectTriggers();
  for (let i = 0; i < existing.length; i++) {
    if (existing[i].getHandlerFunction() === 'syncPastLeadsFromGmail') {
      ScriptApp.deleteTrigger(existing[i]);
    }
  }
  ScriptApp.newTrigger('syncPastLeadsFromGmail')
    .timeBased()
    .everyHours(1)
    .create();
  appendSyncLog_('installHourlyGmailSyncTrigger', 'Installed hourly Gmail backup sync trigger');
}
