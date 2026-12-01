export function sanitizePlainText(input = '') {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function maskContactForLog(contact = '') {
  const clean = String(contact).trim();
  if (clean.includes('@')) {
    const [user, domain] = clean.split('@');
    return `${user.slice(0, 2)}***@${domain}`;
  }
  if (clean.length >= 6) {
    return `${clean.slice(0, 2)}****${clean.slice(-2)}`;
  }
  return '***';
}
