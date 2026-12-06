import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Building2, Coins, ExternalLink, Film, Images, Landmark } from 'lucide-react';
import { OTRAS_OBRAS_RENDICION_2024, getObraCover } from '@jessica-barranco/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { ObraModalView } from '../../components/ObraModal.view.jsx';
import { useObras } from './useObras.hook.js';

export function ObrasView() {
  const {
    categories,
    activeCategory,
    setActiveCategory,
    filteredObras,
    modalObra,
    openModal,
    closeModal
  } = useObras();

  return (
    <section
      id="obras"
      aria-labelledby="obras-title"
      className="below-fold-section bg-[#FFFBF2] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#CD621C]/15 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#CD621C]">
              04 · BUENAS PRÁCTICAS
            </span>
            <h2 id="obras-title" className="font-display mt-3 text-3xl font-black text-[#072C45] sm:text-5xl">
              Obras de la gestión
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Consulta el catálogo de obras y conoce qué se hizo, quién ejecutó cada intervención y a quién beneficia. Haz clic en cada cuadro para abrir su ficha con fotos, videos y fuentes.
            </p>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#126EA1]">
              Catálogo de obras · Gestión 2023–2026 · Corte al 2 de diciembre de 2026
            </p>
          </div>

          <div role="tablist" aria-label="Filtrar obras por categoría" className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                    isActive ? 'text-white' : 'bg-white text-[#072C45] ring-1 ring-[#126EA1]/20 hover:bg-[#126EA1]/10'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="obras-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#126EA1]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredObras.map((obra, idx) => (
              <motion.article
                key={obra.slug}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94, y: -10 }}
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 360, damping: 24 } }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
                onClick={() => openModal(obra)}
                className="group cursor-pointer overflow-hidden rounded-3xl border border-[#126EA1]/15 bg-white shadow-lg transition-shadow hover:shadow-2xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#072C45]">
                  {getObraCover(obra) ? (
                    <img
                      src={getObraCover(obra)}
                      alt={obra.nombre}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#126EA1] via-[#0A4366] to-[#072C45]">
                      <Landmark className="h-14 w-14 text-[#FFBF08]/80 transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#072C45]/80 via-transparent to-transparent" />
                  <span
                    className="absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[11px] font-extrabold text-white shadow"
                    style={{ backgroundColor: obra.color }}
                  >
                    {obra.categoria}
                  </span>
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-bold text-white">
                    <span className="rounded-full bg-[#072C45]/80 px-2.5 py-0.5 text-[#FFBF08] backdrop-blur-sm">
                      {obra.estado}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-black/45 px-2.5 py-0.5 backdrop-blur-sm">
                      <Images className="h-3 w-3" /> {obra.galeria?.length || 0}
                      {(obra.videos?.length || 0) + (obra.videosExternos?.length || 0) > 0 && (
                        <>
                          <Film className="ml-1 h-3 w-3 text-[#FFBF08]" />{' '}
                          {(obra.videos?.length || 0) + (obra.videosExternos?.length || 0)}
                        </>
                      )}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-display text-xl font-extrabold leading-snug text-[#072C45] group-hover:text-[#126EA1]">
                    {obra.nombre}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {obra.resumen}
                  </p>

                  <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-700">
                    <p className="flex items-center gap-1.5 font-semibold">
                      <Building2 className="h-3.5 w-3.5 shrink-0 text-[#126EA1]" />
                      <span className="truncate">{obra.ejecutor}</span>
                    </p>
                    <p className="flex items-center gap-1.5 font-bold text-[#CD621C]">
                      <Coins className="h-3.5 w-3.5 shrink-0 text-[#FFBF08]" />
                      <span className="truncate">{obra.inversion}</span>
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#126EA1] group-hover:text-[#DD0E22]">
                      Ver detalles de la obra
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#126EA1]/10 text-[#126EA1] transition-colors group-hover:bg-[#FFBF08] group-hover:text-[#072C45]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-10 flex flex-col gap-3 rounded-3xl border border-[#126EA1]/15 bg-white p-5 shadow-md sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#CD621C]">
              {OTRAS_OBRAS_RENDICION_2024.titulo}
            </p>
            <p className="mt-1 text-sm text-slate-700">{OTRAS_OBRAS_RENDICION_2024.descripcion}</p>
          </div>
          <a
            href={OTRAS_OBRAS_RENDICION_2024.fuente}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#126EA1]/10 px-4 py-2 text-xs font-extrabold text-[#126EA1] transition-colors hover:bg-[#126EA1] hover:text-white"
          >
            <span>Ver rendición de cuentas</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </div>

      <ObraModalView obra={modalObra} onClose={closeModal} />
    </section>
  );
}
