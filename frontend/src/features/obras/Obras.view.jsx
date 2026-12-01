import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Building2, Coins, Film, Images } from 'lucide-react';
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
              Consulta el catálogo de obras y haz clic en cada cuadro para abrir la ficha detallada con galería fotográfica, videos, inversión y beneficiarios.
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
                  className={`relative rounded-full px-4 py-2 text-xs font-extrabold transition ${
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

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredObras.map((obra, idx) => (
            <motion.article
              key={obra.slug}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onClick={() => openModal(obra)}
              className="gpu-card group cursor-pointer overflow-hidden rounded-3xl border border-[#126EA1]/15 bg-white shadow-lg hover:shadow-2xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#072C45]">
                <img
                  src={obra.imagenPrincipal}
                  alt={obra.nombre}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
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
                    <Images className="h-3 w-3" /> {obra.galeria.length}
                    {obra.videos?.length > 0 && (
                      <>
                        <Film className="ml-1 h-3 w-3 text-[#FFBF08]" /> {obra.videos.length}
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
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#126EA1]/10 text-[#126EA1] transition group-hover:bg-[#FFBF08] group-hover:text-[#072C45]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ObraModalView obra={modalObra} onClose={closeModal} />
    </section>
  );
}
