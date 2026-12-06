import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  OBRAS_BARRANCO,
  MEDIOS_BARRANCO,
  CIFRAS_POR_SERVICIO,
  BARRANCO_TOPOEXPORT_2D_URL,
  BARRANCO_TOPOEXPORT_ROADS_2D_URL,
  BARRANCO_TOPOEXPORT_STREETSCAPE_URL,
  BARRANCO_TOPOEXPORT_TILES,
  ObraSchema,
  MedioSchema,
  CifraServicioSchema,
  ContactoInputSchema
} from '../packages/shared/src/index.js';
import { BARRANCO_ROAD_CORRIDORS } from '../frontend/src/core/map/map.barranco.roads.js';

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

      if (obra.imagenPrincipal) {
        const mainFile = path.join(ROOT, 'frontend/public', obra.imagenPrincipal);
        expect(fs.existsSync(mainFile)).toBe(true);
      }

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

describe('Integridad de modelos TopoExport 2D/3D y limpieza del trazo rojo', () => {
  it('los dos mosaicos GLB y el GeoJSON 2D de TopoExport existen en frontend/public', () => {
    expect(BARRANCO_TOPOEXPORT_TILES.length).toBe(2);
    for (const tile of BARRANCO_TOPOEXPORT_TILES) {
      const glbPath = path.join(ROOT, 'frontend/public', tile.glbUrl);
      expect(fs.existsSync(glbPath)).toBe(true);
      expect(tile.origin).toHaveLength(2);
      expect(tile.bounds.west).toBeLessThan(tile.bounds.east);
      expect(tile.bounds.south).toBeLessThan(tile.bounds.north);
    }

    const geoPath = path.join(ROOT, 'frontend/public', BARRANCO_TOPOEXPORT_2D_URL);
    expect(fs.existsSync(geoPath)).toBe(true);
    const geo = JSON.parse(fs.readFileSync(geoPath, 'utf8'));
    expect(geo.type).toBe('FeatureCollection');
    expect(geo.features.length).toBeGreaterThan(1000);

    expect(fs.existsSync(path.join(ROOT, 'frontend/public', BARRANCO_TOPOEXPORT_STREETSCAPE_URL))).toBe(true);
    const roads2dPath = path.join(ROOT, 'frontend/public', BARRANCO_TOPOEXPORT_ROADS_2D_URL);
    expect(fs.existsSync(roads2dPath)).toBe(true);
    const roads2d = JSON.parse(fs.readFileSync(roads2dPath, 'utf8'));
    expect(roads2d.features.length).toBeGreaterThan(100);
  });

  it('no existen carpetas topoexport sueltas en la raíz ni trazos rojos de ruta en los mapas', () => {
    expect(fs.existsSync(path.join(ROOT, 'topoexport-A35A34'))).toBe(false);
    expect(fs.existsSync(path.join(ROOT, 'topoexport-F5056B'))).toBe(false);

    const mapFiles = [
      'frontend/src/core/map/BarrancoMapLibre.view.jsx',
      'frontend/src/core/map/BarrancoLeafletMap.view.jsx',
      'frontend/src/features/geovisor/GeovisorPage.view.jsx',
      'frontend/src/features/impacto/Impacto.view.jsx'
    ];
    for (const rel of mapFiles) {
      const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      expect(src).not.toContain('barranco-route');
      expect(src).not.toContain('RUTA_TURISTICA_BARRANCO');
    }
  });

  it('los corredores viales de animación están dentro de Barranco y tienen holgura segura con las casas', () => {
    expect(BARRANCO_ROAD_CORRIDORS.length).toBeGreaterThanOrEqual(10);
    for (const road of BARRANCO_ROAD_CORRIDORS) {
      expect(road.lengthM).toBeGreaterThan(300);
      expect(road.points.length).toBeGreaterThanOrEqual(2);
      expect(road.minClearanceM).toBeGreaterThanOrEqual(3.2);
      expect(road.laneOffsetM + 1.0).toBeLessThan(road.minClearanceM);
      for (const [lat, lng] of road.points) {
        expect(lat).toBeGreaterThan(-12.16);
        expect(lat).toBeLessThan(-12.13);
        expect(lng).toBeGreaterThan(-77.035);
        expect(lng).toBeLessThan(-77.01);
      }
    }
  });
});
