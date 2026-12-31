-- Enterprise Lead Database Security & Integrity Hardening (lr-d1-db)
-- Additive migration preserving all existing lead records.

ALTER TABLE leads ADD COLUMN ip_hash TEXT;
ALTER TABLE leads ADD COLUMN updated_at DATETIME;
ALTER TABLE leads ADD COLUMN last_status_by TEXT;

UPDATE leads
SET lead_uid = 'lr_legacy_' || id
WHERE lead_uid IS NULL OR TRIM(lead_uid) = '';

UPDATE leads
SET updated_at = created_at
WHERE updated_at IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_lead_uid_unique
    ON leads(lead_uid)
    WHERE lead_uid IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_leads_phone_created
    ON leads(phone, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_leads_ip_created
    ON leads(ip_hash, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_leads_status
    ON leads(status);

CREATE TABLE IF NOT EXISTS lead_audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    action TEXT NOT NULL,
    lead_id INTEGER,
    lead_uid TEXT,
    actor_ip_hash TEXT,
    details TEXT
);

CREATE INDEX IF NOT EXISTS idx_audit_created_at
    ON lead_audit_log(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_audit_action_ip_created
    ON lead_audit_log(action, actor_ip_hash, created_at DESC);
