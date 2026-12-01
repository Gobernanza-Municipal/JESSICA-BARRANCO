import { useState } from 'react';
import { ContactoInputSchema } from '@jessica-barranco/shared';
import { postContacto } from '../../core/api/apiClient.js';

const INITIAL = {
  nombre: '',
  contacto: '',
  mensaje: '',
  aceptaTerminos: false,
  aceptaPrivacidad: false
};

export function useHablemos() {
  const [form, setForm] = useState(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (status.text) setStatus({ type: '', text: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const parsed = ContactoInputSchema.safeParse(form);
    if (!parsed.success) {
      setStatus({
        type: 'error',
        text: parsed.error.issues[0]?.message || 'Verifica los campos obligatorios.'
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await postContacto(parsed.data);
      if (!res.ok) {
        setStatus({ type: 'error', text: res.error || 'No se pudo enviar tu contacto.' });
      } else {
        setStatus({
          type: 'success',
          text: res.message || 'Gracias por escribirnos. Tu contacto fue registrado con éxito.'
        });
        setForm(INITIAL);
      }
    } catch {
      setStatus({ type: 'error', text: 'Error de conexión con el servidor. Intenta nuevamente.' });
    } finally {
      setSubmitting(false);
    }
  };

  return { form, submitting, status, updateField, handleSubmit };
}
