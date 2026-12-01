import crypto from 'node:crypto';
import {
  ContactoInputSchema,
  sanitizePlainText,
  maskContactForLog
} from '@jessica-barranco/shared';
import { contactoRepository } from '../adapters/contacto.repository.js';

export async function executeRegistrarContacto(rawBody, meta = {}) {
  const parsed = ContactoInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      error: parsed.error.issues[0]?.message || 'Verifica los campos del formulario.'
    };
  }

  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  const cleanName = sanitizePlainText(parsed.data.nombre);
  const cleanContact = sanitizePlainText(parsed.data.contacto);
  const cleanMessage = sanitizePlainText(parsed.data.mensaje);

  await contactoRepository.saveContact({
    id,
    nombre: cleanName,
    contacto: cleanContact,
    mensaje: cleanMessage,
    createdAt: now
  });

  await contactoRepository.saveLegalConsentAudit({
    consentId: id,
    policyVersion: 'LEY-29733-v1.0',
    aceptaTerminos: true,
    aceptaPrivacidad: true,
    maskedContact: maskContactForLog(cleanContact),
    ip: meta.ip || 'unknown',
    timestamp: now
  });

  return {
    ok: true,
    status: 201,
    data: { id, createdAt: now }
  };
}
