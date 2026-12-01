import { executeGetPortalData } from './use-cases/GetPortalData.usecase.js';

export function getPortalDataController(_req, res) {
  const payload = executeGetPortalData();
  res.setHeader('Cache-Control', 'public, max-age=60');
  res.status(200).json({ ok: true, data: payload });
}
