import React from 'react';
import { HeartHandshake, Landmark, Shield } from 'lucide-react';
import { CONOCEME_DATA, PORTAL_BRAND } from '@jessica-barranco/shared';
import { Reveal } from '../../components/Reveal.view.jsx';

const PILAR_ICONS = {
  seguridad: Shield,
  patrimonio: Landmark,
  bienestar: HeartHandshake
};

export function ConocemeView() {
  return (
    <section
      id="conoceme"
      aria-labelledby="conoceme-title"
      className="relative overflow-hidden bg-[#FFFBF2] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border-4 border-white bg-gradient-to-br from-[#126EA1] via-[#0A4366] to-[#CD621C] shadow-2xl">
              <img
                src="/media/sendero-turistico/foto-1.png"
                alt="Sendero Turístico de Barranco"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />
              <img
                src={PORTAL_BRAND.retratoUrl}
                alt="Jessica Vargas Gómez, Alcaldesa de Barranco"
                loading="lazy"
                decoding="async"
                className="relative z-10 mx-auto h-[400px] w-auto object-contain pt-6 drop-shadow-2xl"
              />
              <div className="relative z-20 flex items-center justify-between bg-[#072C45]/92 px-5 py-3.5 text-white">
                <div>
                  <p className="text-xs font-extrabold text-[#FFBF08]">{PORTAL_BRAND.alcaldesa}</p>
                  <p className="text-[11px] text-sky-100">{PORTAL_BRAND.cargo}</p>
                </div>
                <span className="rounded-full bg-[#DD0E22] px-3 py-1 text-[11px] font-extrabold">
                  2023–2026
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[#126EA1]/12 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#126EA1]">
              {CONOCEME_DATA.etiqueta}
            </span>
            <h2
              id="conoceme-title"
              className="font-display mt-3 text-3xl font-black tracking-tight text-[#072C45] sm:text-5xl"
            >
              {CONOCEME_DATA.titulo}
            </h2>
            <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-[#126EA1] via-[#FFBF08] to-[#CD621C]" />
            <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg">
              {CONOCEME_DATA.biografia}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {CONOCEME_DATA.pilares.map((pilar) => {
                const Icon = PILAR_ICONS[pilar.id] || Shield;
                return (
                  <article
                    key={pilar.id}
                    className="gpu-card rounded-2xl border border-[#126EA1]/15 bg-white p-5 shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow"
                        style={{ backgroundColor: pilar.color }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#FFBF08]/25 px-2.5 py-0.5 text-[11px] font-extrabold text-[#072C45]">
                        {pilar.valor}
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-sm font-extrabold text-[#072C45]">{pilar.titulo}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {pilar.descripcion}
                    </p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
