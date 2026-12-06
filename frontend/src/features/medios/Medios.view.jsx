import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Newspaper } from 'lucide-react';
import { MEDIOS_BARRANCO } from '@jessica-barranco/shared';
import { Reveal } from '../../components/Reveal.view.jsx';

export function MediosView() {
  return (
    <section
      id="medios"
      aria-labelledby="medios-title"
      className="below-fold-section bg-[#FFFBF2] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DD0E22]/12 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#DD0E22]">
            <Newspaper className="h-3.5 w-3.5" />
            <span>06 · BARRANCO EN LOS MEDIOS</span>
          </span>
          <h2 id="medios-title" className="font-display mt-3 text-3xl font-black text-[#072C45] sm:text-5xl">
            Mira, escucha y lee
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Explora entrevistas, reportajes de televisión, artículos digitales y notas de prensa sobre la gestión municipal en Barranco.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {MEDIOS_BARRANCO.map((item, idx) => (
            <motion.article
              key={item.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 360, damping: 24 } }}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#126EA1]/15 bg-white shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#072C45]">
                <img
                  src={item.imagen}
                  alt={item.titulo}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#FFBF08] px-3 py-0.5 text-[10px] font-extrabold uppercase text-[#072C45]">
                  {item.tipo}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-extrabold text-[#126EA1]">
                    {item.medio} · <span className="text-[#CD621C]">{item.fecha}</span>
                  </p>
                  <h3 className="font-display mt-2 text-base font-extrabold leading-snug text-[#072C45] group-hover:text-[#126EA1]">
                    {item.titulo}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.resumen}</p>
                </div>
                <a
                  href={item.enlace}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#126EA1] hover:text-[#DD0E22]"
                >
                  <span>Ver nota original</span>
                  <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
