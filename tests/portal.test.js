import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  OBRAS_BARRANCO,
  MEDIOS_BARRANCO,
  CIFRAS_POR_SERVICIO,
  ObraSchema,
  MedioSchema,
  CifraServicioSchema,
  ContactoInputSchema
} from '../packages/shared/src/index.js';

const ROOT = process.cwd();

describe('Integridad SEO y Metadatos (frontend/index.html)', () => {
  const html = fs.readFileSync(path.join(ROOT, 'frontend/index.html'), 'utf8');

  it('incluye title, meta description > 20 chars, viewport, canonical, OG y favicon SVG', () => {
    expect(html).toMatch(/<title>[^<]{15,}<\/title>/);
    const descMatch = html.match(/name="description"[\s\S]*?content="([^"]+)"/);
    expect(descMatch?.[1]?.length).toBeGreaterThan(20);
    expect(html).toContain('name="viewport"');
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('property="og:title"');
    expect(html).toContain('name="twitter:card"');
    expect(html).toContain('href="/favicon.svg"');
  });
});

describe('Validación Zod de catálogos y archivos multimedia reales', () => {
  it('todas las obras cumplen ObraSchema, tienen slugs únicos y archivos multimedia existentes', () => {
    const slugs = new Set();
    for (const obra of OBRAS_BARRANCO) {
      expect(() => ObraSchema.parse(obra)).not.toThrow();
      expect(slugs.has(obra.slug)).toBe(false);
      slugs.add(obra.slug);

      const mainFile = path.join(ROOT, 'frontend/public', obra.imagenPrincipal);
      expect(fs.existsSync(mainFile)).toBe(true);

      for (const img of obra.galeria) {
        expect(fs.existsSync(path.join(ROOT, 'frontend/public', img))).toBe(true);
      }
      for (const vid of obra.videos || []) {
        expect(fs.existsSync(path.join(ROOT, 'frontend/public', vid))).toBe(true);
      }
    }
  });

  it('todos los medios cumplen MedioSchema y tienen slugs únicos', () => {
    const slugs = new Set();
    for (const m of MEDIOS_BARRANCO) {
      expect(() => MedioSchema.parse(m)).not.toThrow();
      expect(slugs.has(m.slug)).toBe(false);
      slugs.add(m.slug);
    }
  });

  it('todas las cifras por servicio cumplen CifraServicioSchema', () => {
    expect(CIFRAS_POR_SERVICIO.length).toBeGreaterThanOrEqual(8);
    for (const srv of CIFRAS_POR_SERVICIO) {
      expect(() => CifraServicioSchema.parse(srv)).not.toThrow();
    }
  });
});

describe('Cumplimiento Legal Ley N° 29733 en formulario de contacto', () => {
  it('rechaza envíos sin doble consentimiento individual', () => {
    const res = ContactoInputSchema.safeParse({
      nombre: 'Ana Torres',
      contacto: 'ana@barranco.pe',
      mensaje: 'Hola',
      aceptaTerminos: true,
      aceptaPrivacidad: false
    });
    expect(res.success).toBe(false);
  });

  it('acepta envíos válidos con ambas casillas marcadas', () => {
    const res = ContactoInputSchema.safeParse({
      nombre: 'Ana Torres',
      contacto: '999888777',
      mensaje: 'Quiero información sobre talleres',
      aceptaTerminos: true,
      aceptaPrivacidad: true
    });
    expect(res.success).toBe(true);
  });
});
