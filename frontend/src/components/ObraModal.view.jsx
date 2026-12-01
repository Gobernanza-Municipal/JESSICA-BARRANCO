import React, { useEffect, useRef, useState } from 'react';
import { Building2, Calendar, CheckCircle2, Coins, Film, Images, MapPin, Users, X } from 'lucide-react';
import { useDialogControl } from '../core/hooks/useDialogFallback.js';

export function ObraModalView({ obra, onClose }) {
  const dialogRef = useRef(null);
  const [activePhoto, setActivePhoto] = useState(obra?.imagenPrincipal || '');
  const [tab, setTab] = useState('fotos');

  useDialogControl(dialogRef, Boolean(obra), onClose);

  useEffect(() => {
    if (obra) {
      setActivePhoto(obra.imagenPrincipal);
      setTab('fotos');
    }
  }, [obra]);

  return (
    <dialog ref={dialogRef} closedby="any" aria-labelledby="obra-modal-title">
      {obra && (
        <div className="overflow-hidden rounded-3xl border border-white/25 bg-[#FFFBF2] text-[#072C45] shadow-2xl">
          <div className="grid md:grid-cols-12">
            {/* Columna multimedia */}
            <div className="relative flex flex-col justify-between bg-[#072C45] p-4 text-white md:col-span-6">
              <div className="flex items-center justify-between gap-2 pb-3">
                <span
                  className="rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white"
                  style={{ backgroundColor: obra.color }}
                >
                  {obra.categoria}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTab('fotos')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      tab === 'fotos' ? 'bg-[#FFBF08] text-[#072C45]' : 'bg-white/10 text-white'
                    }`}
                  >
                    <Images className="h-3 w-3" />
                    <span>Fotos ({obra.galeria.length})</span>
                  </button>
                  {obra.videos?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setTab('videos')}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        tab === 'videos' ? 'bg-[#FFBF08] text-[#072C45]' : 'bg-white/10 text-white'
                      }`}
                    >
                      <Film className="h-3 w-3" />
                      <span>Video ({obra.videos.length})</span>
                    </button>
                  )}
                  {obra.antesImagenes?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setTab('antes')}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        tab === 'antes' ? 'bg-[#DD0E22] text-white' : 'bg-white/10 text-white'
                      }`}
                    >
                      <span>Antes</span>
                    </button>
                  )}
                </div>
              </div>

              {tab === 'fotos' && (
                <>
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#0A4366]">
                    <img
                      src={activePhoto || obra.imagenPrincipal}
                      alt={obra.nombre}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="snap-carousel mt-3 flex gap-2 overflow-x-auto pb-1">
                    {obra.galeria.map((img, i) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setActivePhoto(img)}
                        className={`h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                          activePhoto === img ? 'border-[#FFBF08] scale-105' : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt={`${obra.nombre} vista ${i + 1}`} loading="lazy" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                </>
              )}

              {tab === 'videos' && obra.videos?.length > 0 && (
                <div className="space-y-2.5">
                  {obra.videos.map((vid, idx) => (
                    <video
                      key={vid}
                      src={vid}
                      controls
                      preload="metadata"
                      className="aspect-video w-full rounded-2xl bg-black object-cover"
                    >
                      Tu navegador no soporta video HTML5 ({idx + 1}).
                    </video>
                  ))}
                </div>
              )}

              {tab === 'antes' && obra.antesImagenes?.length > 0 && (
                <div className="grid grid-cols-2 gap-2.5">
                  {obra.antesImagenes.map((img, idx) => (
                    <figure key={img} className="overflow-hidden rounded-2xl border border-white/20">
                      <img src={img} alt={`Estado anterior ${idx + 1} de ${obra.nombre}`} className="aspect-[4/3] w-full object-cover" />
                      <figcaption className="bg-[#DD0E22] px-2.5 py-1 text-center text-[11px] font-extrabold text-white">
                        Antes de la intervención #{idx + 1}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>

            {/* Columna ficha técnica */}
            <div className="flex max-h-[85dvh] flex-col justify-between overflow-y-auto p-6 md:col-span-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#126EA1]">
                      <MapPin className="h-3.5 w-3.5 text-[#CD621C]" />
                      <span>{obra.sector}</span>
                    </p>
                    <h3 id="obra-modal-title" className="font-display mt-1 text-2xl font-extrabold leading-tight text-[#072C45]">
                      {obra.nombre}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar detalle de obra"
                    className="touch-target flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#126EA1]/10 text-[#072C45] transition hover:bg-[#DD0E22] hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-700">{obra.detalle}</p>

                <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#126EA1]/15 bg-white p-3.5 shadow-sm">
                    <dt className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[#126EA1]">
                      <Calendar className="h-3.5 w-3.5 text-[#CD621C]" /> Estado
                    </dt>
                    <dd className="mt-1 text-xs font-bold text-[#072C45]">{obra.estado}</dd>
                  </div>
                  <div className="rounded-2xl border border-[#126EA1]/15 bg-white p-3.5 shadow-sm">
                    <dt className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[#126EA1]">
                      <Coins className="h-3.5 w-3.5 text-[#FFBF08]" /> Inversión
                    </dt>
                    <dd className="mt-1 text-xs font-bold text-[#072C45]">{obra.inversion}</dd>
                  </div>
                  <div className="rounded-2xl border border-[#126EA1]/15 bg-white p-3.5 shadow-sm sm:col-span-2">
                    <dt className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[#126EA1]">
                      <Building2 className="h-3.5 w-3.5 text-[#126EA1]" /> Ejecución
                    </dt>
                    <dd className="mt-1 text-xs font-bold text-[#072C45]">{obra.ejecutor}</dd>
                  </div>
                  <div className="rounded-2xl border border-[#126EA1]/15 bg-white p-3.5 shadow-sm sm:col-span-2">
                    <dt className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[#126EA1]">
                      <Users className="h-3.5 w-3.5 text-[#DD0E22]" /> Beneficiarios
                    </dt>
                    <dd className="mt-1 text-xs font-semibold text-slate-700">{obra.beneficiarios}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#126EA1]/15 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#126EA1]">
                  <CheckCircle2 className="h-4 w-4 text-[#CD621C]" />
                  <span>Gestión Barranco 2023–2026</span>
                </span>
                <a
                  href={`/?vista=geovisor&obra=${obra.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#126EA1] px-4 py-2 text-xs font-extrabold text-white shadow transition hover:bg-[#0A4366]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#FFBF08]" />
                  <span>Ubicar en Geovisor 3D</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
