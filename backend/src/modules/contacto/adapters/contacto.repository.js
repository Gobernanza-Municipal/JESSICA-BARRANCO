import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { appendJsonRecordAtomic } from '../../../core/storage/atomicJsonStore.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../../../../data');
const CONTACTS_FILE = path.join(DATA_DIR, 'contactos_barranco.json');
const CONSENT_AUDIT_FILE = path.join(DATA_DIR, 'legal_consent_audit.json');

export const contactoRepository = {
  async saveContact(record) {
    return appendJsonRecordAtomic(CONTACTS_FILE, record);
  },
  async saveLegalConsentAudit(auditRecord) {
    return appendJsonRecordAtomic(CONSENT_AUDIT_FILE, auditRecord);
  }
};
