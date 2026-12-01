import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Box,
  Compass,
  Eye,
  MapPin,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { OBRAS_BARRANCO, RUTA_TURISTICA_BARRANCO } from '@jessica-barranco/shared';
import { BarrancoMapView } from '../../core/map/BarrancoMap.view.jsx';
import { ObraModalView } from '../../components/ObraModal.view.jsx';

function getInitialObraId() {
  if (typeof window === 'undefined') return OBRAS_BARRANCO[0].id;
  const param = Number(new URLSearchParams(window.location.search).get('obra'));
  const found = OBRAS_BARRANCO.find((o) => o.id === param);
  return found ? found.id : OBRAS_BARRANCO[0].id;
}

export default function GeovisorPageView() {
  const [selectedId, setSelectedId] = useState(getInitialObraId);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modalObra, setModalObra] = useState(null);

  useEffect(() => {
    document.title = 'Geovisor 3D · Barranco — Jessica Vargas Gómez';
  }, []);

  const activeObra = OBRAS_BARRANCO.find((o) => o.id === selectedId) || OBRAS_BARRANCO[0];

  return (
    <div className="flex h-[100dvh] w-screen flex-col overflow-hidden bg-[#072C45] text-white">
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#072C45] px-4 py-2.5 shadow-lg">
        <div className="flex items-center gap-3">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#126EA1]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FFBF08]" />
            <span>Portal</span>
          </a>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFBF08] text-[#072C45] shadow">
              <Box className="h-4 w-4" />
            </span>
            <div>
              <h1 className="text-sm font-extrabold leading-tight sm:text-base">
                Geovisor · Barranco 2D / 3D
              </h1>
              <p className="text-[11px] text-sky-200/85">
                Jessica Vargas Gómez · Obras georreferenciadas, Zona Monumental y Ruta Turística
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSidebarOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#126EA1]"
        >
          {sidebarOpen ? <PanelLeftClose className="h-4 w-4 text-[#FFBF08]" /> : <PanelLeftOpen className="h-4 w-4 text-[#FFBF08]" />}
          <span>{sidebarOpen ? 'Ocultar panel' : 'Ver obras'}</span>
        </button>
      </header>

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {sidebarOpen && (
          <aside className="z-20 flex w-full max-w-[360px] shrink-0 flex-col border-r border-white/15 bg-[#0A4366] sm:w-[360px]">
            <div className="flex-1 overflow-y-auto p-4">
              <div className="overflow-hidden rounded-2xl bg-[#FFFBF2] text-[#072C45] shadow-xl">
                <img
                  src={activeObra.imagenPrincipal}
                  alt={activeObra.nombre}
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold text-white"
                      style={{ backgroundColor: activeObra.color }}
                    >
                      Obra #{activeObra.id} · {activeObra.categoria}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-[#126EA1]">
                      {activeObra.coords[0].toFixed(4)}, {activeObra.coords[1].toFixed(4)}
                    </span>
                  </div>
                  <h2 className="font-display mt-2 text-lg font-extrabold leading-snug">
                    {activeObra.nombre}
                  </h2>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#126EA1]">
                    <MapPin className="h-3.5 w-3.5 text-[#CD621C]" />
                    <span>{activeObra.sector}</span>
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                    {activeObra.resumen}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-200 pt-3">
                    <span className="text-[11px] font-extrabold text-[#CD621C]">{activeObra.estado}</span>
                    <button
                      type="button"
                      onClick={() => setModalObra(activeObra)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#126EA1] px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-[#072C45]"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#FFBF08]" />
                      <span>Ver ficha y galería</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <p className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FFBF08]">
                  <Compass className="h-3.5 w-3.5" />
                  <span>Obras georreferenciadas ({OBRAS_BARRANCO.length})</span>
                </p>
                <ul className="space-y-2">
                  {OBRAS_BARRANCO.map((item) => {
                    const isActive = item.id === selectedId;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition ${
                            isActive
                              ? 'border-[#FFBF08] bg-[#FFBF08] text-[#072C45] shadow-md'
                              : 'border-white/15 bg-white/5 text-white hover:bg-white/15'
                          }`}
                        >
                          <span
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black text-white"
                            style={{ backgroundColor: isActive ? '#072C45' : item.color }}
                          >
                            {item.id}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-extrabold">{item.nombre}</p>
                            <p className={`truncate text-[10px] ${isActive ? 'text-[#072C45]/80' : 'text-sky-200/80'}`}>
                              {item.estado}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </aside>
        )}

        <div className="relative min-w-0 flex-1 p-2">
          <BarrancoMapView
            markers={OBRAS_BARRANCO}
            selectedId={selectedId}
            onSelect={setSelectedId}
            routeCoords={RUTA_TURISTICA_BARRANCO}
            defaultEngine="maplibre"
            heightClass="h-full"
          />
        </div>
      </div>

      <ObraModalView obra={modalObra} onClose={() => setModalObra(null)} />
    </div>
  );
}
