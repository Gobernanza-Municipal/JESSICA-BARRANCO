import { executeRegistrarContacto } from './use-cases/RegistrarContacto.usecase.js';

export async function registrarContactoController(req, res) {
  try {
    const result = await executeRegistrarContacto(req.body, { ip: req.ip });
    if (!result.ok) {
      return res.status(result.status).json({ ok: false, error: result.error });
    }
    return res.status(result.status).json({
      ok: true,
      message: 'Gracias por escribirnos. Tu contacto fue registrado con éxito.',
      data: result.data
    });
  } catch {
    return res.status(500).json({
      ok: false,
      error: 'No pudimos registrar tu solicitud en este momento. Intenta nuevamente.'
    });
  }
}
