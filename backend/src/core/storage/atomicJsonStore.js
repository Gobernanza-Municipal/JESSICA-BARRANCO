import fs from 'node:fs/promises';
import path from 'node:path';

export async function appendJsonRecordAtomic(filePath, record) {
  const dir = path.dirname(filePath);
  await fs.mkdir(dir, { recursive: true });

  let existing = [];
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    existing = [];
  }

  existing.push(record);
  const tmpPath = `${filePath}.${Date.now()}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(existing, null, 2), 'utf8');
  await fs.rename(tmpPath, filePath);
  return record;
}
