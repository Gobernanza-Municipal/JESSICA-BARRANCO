import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BarChart3, CheckCircle2 } from 'lucide-react';
import { CIFRAS_DESTACADAS, CIFRAS_POR_SERVICIO } from '@jessica-barranco/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { AnimatedMetric } from '../../components/AnimatedMetric.view.jsx';

export function CifrasView() {
  const [activeId, setActiveId] = useState(CIFRAS_POR_SERVICIO[0].id);
  const activeService =
    CIFRAS_POR_SERVICIO.find((s) => s.id === activeId) || CIFRAS_POR_SERVICIO[0];

  return (
    <section
      id="cifras"
      aria-labelledby="cifras-title"
      className="below-fold-section relative overflow-hidden bg-[#126EA1] py-16 text-white sm:py-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#072C45]/85 via-[#126EA1]/90 to-[#0A4366]/95"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFBF08] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#072C45]">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>05 · BARRANCO EN CIFRAS</span>
          </span>
          <h2 id="cifras-title" className="font-display mt-3 text-3xl font-black text-white sm:text-5xl">
            Resultados por servicio
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-sky-100/90 sm:text-base">
            28 alarmas disuasivas reactivadas y 21 espacios públicos recuperados, según la Primera Audiencia Pública de 2024. Filtra por servicio para conocer los avances.
          </p>
        </Reveal>

        {/* 4 KPIs destacados con conteo animado Motion */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CIFRAS_DESTACADAS.map((kpi, idx) => (
            <motion.div
              key={kpi.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { type: 'spring', stiffness: 360, damping: 24 } }}
              className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md transition-shadow hover:shadow-2xl"
            >
              <span
                className="inline-block h-2 w-12 rounded-full"
                style={{ backgroundColor: kpi.color }}
              />
              <p className="font-display mt-3 text-3xl font-black text-[#FFBF08] sm:text-4xl">
                <AnimatedMetric
                  value={kpi.valor}
                  prefix={kpi.prefijo || ''}
                  suffix={kpi.sufijo || ''}
                />
              </p>
              <p className="mt-2 text-sm font-extrabold text-white">{kpi.etiqueta}</p>
              <p className="mt-1 text-[11px] text-sky-200/85">{kpi.fuente}</p>
            </motion.div>
          ))}
        </div>

        {/* Filtros de los 8 servicios municipales */}
        <div
          role="tablist"
          aria-label="Servicios municipales de Barranco"
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {CIFRAS_POR_SERVICIO.map((srv) => {
            const isActive = srv.id === activeId;
            return (
              <button
                key={srv.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(srv.id)}
                className={`touch-target relative rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                  isActive
                    ? 'text-[#072C45]'
                    : 'border border-white/25 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="cifras-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#FFBF08]"
                  />
                )}
                <span className="relative z-10">{srv.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 rounded-3xl border border-white/20 bg-[#FFFBF2] p-6 text-[#072C45] shadow-2xl sm:p-8"
          >
            <div className="flex flex-col justify-between gap-2 border-b border-[#126EA1]/15 pb-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-2xl font-black text-[#072C45]">
                  {activeService.label}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{activeService.resumen}</p>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#126EA1]/10 px-3.5 py-1 text-xs font-extrabold text-[#126EA1]">
                <CheckCircle2 className="h-4 w-4 text-[#CD621C]" />
                <span>Gestión 2023–2026</span>
              </span>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {activeService.metricas.map((m, idx) => (
                <motion.div
                  key={m.titulo}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -3, transition: { type: 'spring', stiffness: 360, damping: 24 } }}
                  className="rounded-2xl border border-[#126EA1]/15 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <p className="font-display text-2xl font-black text-[#126EA1]">{m.valor}</p>
                  <p className="mt-1.5 text-sm font-extrabold text-[#072C45]">{m.titulo}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{m.detalle}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
