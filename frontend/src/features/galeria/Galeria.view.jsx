import React, { useRef, useState } from 'react';
import { Camera, Film, SlidersHorizontal, X } from 'lucide-react';
import { OBRAS_BARRANCO } from '@jessica-barranco/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { useDialogControl } from '../../core/hooks/useDialogFallback.js';

const ALBUMS = [
  { id: 'puente-de-los-suspiros', label: 'Puente de los Suspiros' },
  { id: 'las-palmas', label: 'Las Palmas' },
  { id: 'bajada-de-banos-sendero-turistico', label: 'Sendero Turístico' },
  { id: 'piscina-municipal-temperada', label: 'Piscina Municipal' },
  { id: 'centro-control-monitoreo', label: 'Centro de Control' }
];

const ALL_VIDEOS = [
  { title: 'Puente de los Suspiros renovado', src: '/media/puente-suspiros/video.mp4' },
  { title: 'Obras en Las Palmas', src: '/media/las-palmas/video.mp4' },
  { title: 'Piscina Municipal Temperada · Recorrido 1', src: '/media/piscina-municipal/video-1.mp4' },
  { title: 'Piscina Municipal Temperada · Recorrido 2', src: '/media/piscina-municipal/video-2.mp4' }
];

export function GaleriaView() {
  const [albumSlug, setAlbumSlug] = useState(ALBUMS[0].id);
  const [comparePos, setComparePos] = useState(50);
  const [lightboxImg, setLightboxImg] = useState(null);
  const dialogRef = useRef(null);

  useDialogControl(dialogRef, Boolean(lightboxImg), () => setLightboxImg(null));

  const currentObra = OBRAS_BARRANCO.find((o) => o.slug === albumSlug) || OBRAS_BARRANCO[0];

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-title"
      className="below-fold-section bg-[#F8F2E6] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#126EA1]/15 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#126EA1]">
              <Camera className="h-3.5 w-3.5" />
              <span>GALERÍA MULTIMEDIA DE BARRANCO</span>
            </span>
            <h2 id="galeria-title" className="font-display mt-3 text-3xl font-black text-[#072C45] sm:text-5xl">
              Obras reales en imágenes y video
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {ALBUMS.map((alb) => (
              <button
                key={alb.id}
                type="button"
                onClick={() => setAlbumSlug(alb.id)}
                className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${
                  albumSlug === alb.id
                    ? 'bg-[#CD621C] text-white shadow-md'
                    : 'bg-white text-[#072C45] ring-1 ring-[#126EA1]/20 hover:bg-[#126EA1]/10'
                }`}
              >
                {alb.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid fotográfico del álbum activo */}
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
          {currentObra.galeria.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => setLightboxImg({ src: img, alt: `${currentObra.nombre} — foto ${i + 1}` })}
              className="gpu-card group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#072C45] shadow-md"
            >
              <img
                src={img}
                alt={`${currentObra.nombre} — fotografía ${i + 1}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2 right-2 rounded-full bg-[#072C45]/80 px-2.5 py-0.5 text-[10px] font-extrabold text-[#FFBF08] opacity-0 transition group-hover:opacity-100">
                Ampliar
              </span>
            </button>
          ))}
        </div>

        {/* Comparador interactivo Antes vs Después de la Piscina Municipal Temperada */}
        <div className="mt-12 grid items-center gap-6 rounded-3xl border border-[#126EA1]/20 bg-white p-6 shadow-xl lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DD0E22]/12 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#DD0E22]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Transformación comprobada</span>
            </span>
            <h3 className="font-display mt-3 text-2xl font-black text-[#072C45] sm:text-3xl">
              Piscina Municipal Temperada: Antes y Después
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Desliza el comparador para ver el cambio real entre el estado anterior del recinto y la moderna piscina temperada iluminada que hoy disfrutan los vecinos de Barranco.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="rounded-full bg-[#DD0E22] px-3 py-1 text-xs font-extrabold text-white">Antes</span>
              <input
                type="range"
                min="5"
                max="95"
                value={comparePos}
                onChange={(e) => setComparePos(Number(e.target.value))}
                aria-label="Comparar antes y después de la Piscina Municipal"
                className="h-2 flex-1 cursor-pointer accent-[#126EA1]"
              />
              <span className="rounded-full bg-[#126EA1] px-3 py-1 text-xs font-extrabold text-white">Después</span>
            </div>
          </div>

          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#072C45] shadow-lg lg:col-span-7">
            <img
              src="/media/piscina-municipal/despues-2.png"
              alt="Piscina Municipal Temperada de Barranco renovada"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - comparePos}% 0 0)` }}
            >
              <img
                src="/media/piscina-municipal/antes-1.jpg"
                alt="Estado anterior de la Piscina Municipal de Barranco"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-1 bg-[#FFBF08] shadow-lg"
              style={{ left: `${comparePos}%` }}
            />
            <span className="absolute left-3 top-3 rounded-full bg-[#DD0E22]/90 px-3 py-1 text-[11px] font-extrabold text-white">
              ANTES
            </span>
            <span className="absolute right-3 top-3 rounded-full bg-[#126EA1]/90 px-3 py-1 text-[11px] font-extrabold text-white">
              DESPUÉS
            </span>
          </div>
        </div>

        {/* Videos reales de las obras */}
        <div className="mt-10">
          <p className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#126EA1]">
            <Film className="h-4 w-4 text-[#CD621C]" />
            <span>Recorridos en video ({ALL_VIDEOS.length})</span>
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_VIDEOS.map((vid) => (
              <div key={vid.src} className="overflow-hidden rounded-2xl border border-[#126EA1]/15 bg-[#072C45] shadow-md">
                <video
                  src={vid.src}
                  controls
                  preload="metadata"
                  className="aspect-video w-full bg-black object-cover"
                />
                <p className="px-3.5 py-2.5 text-xs font-bold text-[#FFFBF2]">{vid.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <dialog ref={dialogRef} closedby="any" aria-label="Vista ampliada de fotografía">
        {lightboxImg && (
          <div className="relative overflow-hidden rounded-3xl bg-[#072C45] p-2 shadow-2xl">
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Cerrar imagen"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#072C45]/85 text-white hover:bg-[#DD0E22]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.alt}
              className="max-h-[82dvh] w-auto rounded-2xl object-contain"
            />
            <p className="px-4 py-2.5 text-center text-xs font-bold text-[#FFBF08]">
              {lightboxImg.alt}
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}
