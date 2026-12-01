import React from 'react';
import { Compass, ExternalLink, Grid2x2, Layers, MapPin } from 'lucide-react';

export function GeovisorPreviewCard({
  activeObra,
  href = '/?vista=geovisor'
}) {
  return (
    <div className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-white/25 bg-[#072C45] p-6 text-white shadow-2xl">
      <div className="absolute inset-0">
        <img
          src={activeObra?.imagenPrincipal || '/media/puente-suspiros/foto-1.png'}
          alt="Vista del distrito de Barranco para el Geovisor"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-30 transition-all duration-500"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#072C45]/95 via-[#126EA1]/85 to-[#CD621C]/55"
        />
      </div>

      <div className="relative z-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFBF08] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#072C45] shadow">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Geovisor Interactivo · Barranco 2D / 3D</span>
        </span>
        <h3 className="font-display mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          Explora las obras en el mapa de Barranco
        </h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-sky-100/95">
          Recorre la Zona Monumental, el Puente de los Suspiros, Las Palmas, la Bajada de Baños, La Ermita, la Piscina Temperada y el Centro de Control en modo calles, satélite y 3D con órbita 360°.
        </p>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
            <Grid2x2 className="h-4 w-4 text-[#FFBF08]" />
            <p className="mt-1.5 text-xs font-extrabold">Perímetros reales</p>
            <p className="text-[11px] text-sky-100/80">Barranco y Zona Monumental</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
            <MapPin className="h-4 w-4 text-[#FFBF08]" />
            <p className="mt-1.5 text-xs font-extrabold">Ruta Turística</p>
            <p className="text-[11px] text-sky-100/80">6 obras georreferenciadas</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
            <Layers className="h-4 w-4 text-[#FFBF08]" />
            <p className="mt-1.5 text-xs font-extrabold">Motor 2D y 3D</p>
            <p className="text-[11px] text-sky-100/80">Satélite, calles y trazo</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-6 flex flex-col gap-3 border-t border-white/20 pt-4 sm:flex-row sm:items-center sm:justify-between">
        {activeObra && (
          <div className="min-w-0 text-xs">
            <p className="font-extrabold text-[#FFBF08]">{activeObra.nombre}</p>
            <p className="mt-0.5 truncate text-[11px] text-sky-100/90">{activeObra.sector}</p>
            <p className="mt-0.5 font-mono text-[10px] text-sky-200/80">
              {activeObra.coords[0].toFixed(4)}, {activeObra.coords[1].toFixed(4)}
            </p>
          </div>
        )}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="touch-target inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FFBF08] px-5 py-3 text-xs font-extrabold text-[#072C45] shadow-xl ring-2 ring-white/80 transition hover:bg-[#ffe066] sm:text-sm"
        >
          <Compass className="h-4 w-4" />
          <span>Abrir Geovisor 3D</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
