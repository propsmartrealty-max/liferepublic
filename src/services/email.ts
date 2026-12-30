import { personalizationStore } from '../lib/personalizationStore';
import { api } from './api';

export const emailService = {
    sendLeadNotification: async (lead: {
        name: string;
        phone: string;
        email?: string;
        message?: string;
        project?: string;
        source?: string;
    }) => {
        const history = personalizationStore.getHistory();
        const intentNote = `Intent Score: ${history.intentScore || 0}${history.lastSector ? ` | Sector: ${history.lastSector}` : ''}`;

        try {
            const res = await api.leads.create({
                name: lead.name,
                phone: lead.phone,
                email: lead.email,
                cluster: lead.project || 'Life Republic Township',
                enquiryType: 'Project Notification Request',
                message: [lead.message || 'Requesting details.', intentNote].filter(Boolean).join(' | '),
                source: lead.source || (typeof window !== 'undefined' ? window.location.hostname : 'Life Republic'),
            });
            return Boolean(res?.success);
        } catch (err) {
            console.error('[Email Dispatch] Failed:', err);
            return false;
        }
    }
};
