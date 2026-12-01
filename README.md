# Portal Oficial — Jessica Vargas Gómez · Alcaldesa de Barranco (2023–2026)

> **Barranco, el legado que se vive en sus calles.**
> **Autor Oficial:** Ricardo Alonso Rodriguez Malaver (DNI: 74909613) | GitHub: ROMA147258

## Arquitectura (Topología A — Monolito Modular con NPM Workspaces)

- `packages/shared/`: Única fuente de verdad (`@jessica-barranco/shared`) con datos georreferenciados de Barranco, catálogo de obras, cifras por servicio, galería multimedia, prensa y esquemas Zod.
- `backend/`: API REST modular en Express con Helmet, CORS, Rate Limiting, compresión HTTP, almacenamiento atómico JSON y auditoría legal (Ley N° 29733).
- `frontend/`: SPA React 19 + Vite + Tailwind CSS v4 + Motion (`motion/react`) + Geovisor 2D/3D (Leaflet + MapLibre GL + Three.js).
- `tests/`: Suite automatizada con Vitest (integridad SEO, esquemas Zod, unicidad de slugs y endpoints REST).

## Arranque Rápido

```bash
npm install
npm run dev
```

O ejecutar directamente `arrancar_servidor.bat`.
- Portal ciudadano: `http://localhost:5173/`
- Geovisor 3D de Barranco: `http://localhost:5173/?vista=geovisor`
- API Health: `http://localhost:4000/api/health`
