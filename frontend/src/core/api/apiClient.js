const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function postContacto(payload) {
  const res = await fetch(`${API_BASE}/contacto`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const json = await res.json().catch(() => ({ ok: false, error: 'Error de conexión.' }));
  if (!res.ok) {
    return { ok: false, error: json.error || 'No se pudo enviar el mensaje.' };
  }
  return json;
}
