import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { getObraCover } from '@jessica-barranco/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { BarrancoMapView } from '../../core/map/BarrancoMap.view.jsx';
import { GeovisorPreviewCard } from '../../components/GeovisorPreviewCard.view.jsx';
import { ObraModalView } from '../../components/ObraModal.view.jsx';
import { useImpacto } from './useImpacto.hook.js';

export function ImpactoView() {
  const { obras, destacadas, selectedId, selectedObra, setSelectedId, modalObra, openModal, closeModal } = useImpacto();

  return (
    <section
      id="impacto"
      aria-labelledby="impacto-title"
      className="below-fold-section relative overflow-hidden bg-[#072C45] py-16 text-white sm:py-20"
    >
      {/* Fondo fotográfico sutil del Sendero Turístico de Barranco */}
      <div className="absolute inset-0">
        <img
          src="/media/sendero-turistico/foto-2.png"
          alt="Calles históricas de Barranco"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-18"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#072C45]/92 via-[#0A4366]/88 to-[#072C45]/96" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#FFBF08] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#072C45]">
            03 · IMPACTO A LA CIUDAD
          </span>
          <h2 id="impacto-title" className="font-display mt-3 text-3xl font-black text-white sm:text-5xl">
            Lo que cambió en tu barrio
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-sky-100/90 sm:text-base">
            Explora el mapa y descubre qué se hizo en Las Palmas, el Puente de los Suspiros, la Bajada de Baños y la Ermita. Cada punto abre la ubicación, la intervención y su ficha.
          </p>
        </Reveal>

        {/* Mapa interactivo embebido + lista de hitos clicables */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-[#0A4366] p-2 shadow-2xl">
              <BarrancoMapView
                markers={obras}
                selectedId={selectedId}
                onSelect={setSelectedId}
                heightClass="h-[440px] sm:h-[500px]"
              />
            </div>
          </Reveal>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {destacadas.map((obra, idx) => {
                const isSelected = obra.id === selectedId;
                return (
                  <motion.div
                    key={obra.id}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ x: 4 }}
                    className={`relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border p-3 transition-colors ${
                      isSelected
                        ? 'border-[#FFBF08] text-[#072C45] shadow-xl'
                        : 'border-white/15 bg-white/8 text-white backdrop-blur-sm hover:bg-white/15'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="impacto-active-card"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-[#FFBF08]"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedId(obra.id)}
                      className="relative z-10 flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <img
                        src={getObraCover(obra)}
                        alt={obra.nombre}
                        loading="lazy"
                        className="h-12 w-12 shrink-0 rounded-xl object-cover ring-2 ring-white/40"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-extrabold sm:text-sm">{obra.nombre}</p>
                        <p className={`truncate text-[11px] ${isSelected ? 'text-[#072C45]/80' : 'text-sky-200/85'}`}>
                          <MapPin className="mr-1 inline h-3 w-3" />
                          {obra.resumenCorto || obra.estado}
                        </p>
                      </div>
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.94 }}
                      type="button"
                      onClick={() => openModal(obra)}
                      className={`touch-target relative z-10 inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-extrabold transition-colors ${
                        isSelected
                          ? 'bg-[#072C45] text-[#FFBF08] hover:bg-[#126EA1]'
                          : 'bg-[#126EA1] text-white hover:bg-[#FFBF08] hover:text-[#072C45]'
                      }`}
                    >
                      <span>Ficha</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.button>
                  </motion.div>
                );
              })}
            </div>

            <motion.a
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={`/?vista=geovisor&obra=${selectedObra.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-2xl border border-[#FFBF08]/50 bg-[#126EA1] px-5 py-3 text-xs font-extrabold text-white shadow-lg transition-colors hover:bg-[#CD621C]"
            >
              <Compass className="h-4 w-4 text-[#FFBF08]" />
              <span>Abrir Geovisor 3D en pantalla completa</span>
            </motion.a>
          </div>
        </div>

        <Reveal delay={0.08} className="mt-8">
          <GeovisorPreviewCard activeObra={selectedObra} href={`/?vista=geovisor&obra=${selectedObra.id}`} />
        </Reveal>
      </div>

      <ObraModalView obra={modalObra} onClose={closeModal} />
    </section>
  );
}
