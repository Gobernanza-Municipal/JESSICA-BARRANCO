import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Building2,
  Calendar,
  CheckCircle2,
  Coins,
  ExternalLink,
  Film,
  Hammer,
  Images,
  MapPin,
  ShieldCheck,
  Users,
  X
} from 'lucide-react';
import { getEmbedUrl, getObraCover } from '@jessica-barranco/shared';
import { useDialogControl } from '../core/hooks/useDialogFallback.js';

export function ObraModalView({ obra, onClose }) {
  const dialogRef = useRef(null);
  const [activePhoto, setActivePhoto] = useState(getObraCover(obra) || '');
  const [tab, setTab] = useState('fotos');

  useDialogControl(dialogRef, Boolean(obra), onClose);

  const videoCount = (obra?.videos?.length || 0) + (obra?.videosExternos?.length || 0);
  const fichaBlocks = obra
    ? [
        { id: 'que', Icon: Hammer, titulo: obra.tituloQueSeHizo || '¿Qué se hizo?', texto: obra.queSeHizo },
        { id: 'porque', Icon: ShieldCheck, titulo: obra.tituloPorQue || '¿Por qué se intervino?', texto: obra.porQue },
        { id: 'quien', Icon: Users, titulo: obra.tituloAQuien || '¿A quién beneficia?', texto: obra.aQuienBeneficia }
      ].filter((b) => b.texto)
    : [];

  useEffect(() => {
    if (obra) {
      setActivePhoto(getObraCover(obra) || '');
      setTab(obra.galeria?.length || !(obra.videos?.length || obra.videosExternos?.length) ? 'fotos' : 'videos');
    }
  }, [obra]);

  return (
    <dialog ref={dialogRef} closedby="any" aria-labelledby="obra-modal-title">
      {obra && (
        <motion.div
          key={obra.id}
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className="overflow-hidden rounded-3xl border border-white/25 bg-[#FFFBF2] text-[#072C45] shadow-2xl"
        >
          <div className="grid md:grid-cols-12">
            {/* Columna multimedia */}
            <div className="relative flex flex-col justify-start bg-[#072C45] p-4 text-white md:col-span-6">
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
                    className={`relative inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                      tab === 'fotos' ? 'text-[#072C45]' : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {tab === 'fotos' && (
                      <motion.span
                        layoutId="modal-media-tab"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#FFBF08]"
                      />
                    )}
                    <Images className="relative z-10 h-3 w-3" />
                    <span className="relative z-10">Fotos ({obra.galeria?.length || 0})</span>
                  </button>
                  {videoCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setTab('videos')}
                      className={`relative inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        tab === 'videos' ? 'text-[#072C45]' : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {tab === 'videos' && (
                        <motion.span
                          layoutId="modal-media-tab"
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#FFBF08]"
                        />
                      )}
                      <Film className="relative z-10 h-3 w-3" />
                      <span className="relative z-10">Video ({videoCount})</span>
                    </button>
                  )}
                  {obra.antesImagenes?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setTab('antes')}
                      className={`relative inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        tab === 'antes' ? 'text-white' : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {tab === 'antes' && (
                        <motion.span
                          layoutId="modal-media-tab"
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#DD0E22]"
                        />
                      )}
                      <span className="relative z-10">Antes</span>
                    </button>
                  )}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {tab === 'fotos' && (
                  <motion.div
                    key="tab-fotos"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#0A4366]">
                      {!activePhoto && (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                          <Images className="h-8 w-8 text-[#FFBF08]" />
                          <p className="text-xs font-bold text-sky-100">
                            Las fotos de esta intervención están en la fuente oficial.
                          </p>
                        </div>
                      )}
                      {obra.imagenReferencial && activePhoto === obra.imagenPrincipal && (
                        <span className="absolute bottom-2 left-2 z-10 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold italic text-[#072C45]">
                          Ilustración referencial
                        </span>
                      )}
                      <AnimatePresence mode="wait">
                        {activePhoto && (
                        <motion.img
                          key={activePhoto}
                          src={activePhoto}
                          alt={obra.nombre}
                          initial={{ opacity: 0, scale: 1.03 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full w-full object-cover"
                        />
                        )}
                      </AnimatePresence>
                    </div>
                    <div className="snap-carousel mt-3 flex gap-2 overflow-x-auto pb-1">
                      {(obra.galeria || []).map((img, i) => (
                        <motion.button
                          key={img}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          type="button"
                          onClick={() => setActivePhoto(img)}
                          className={`h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                            activePhoto === img ? 'border-[#FFBF08]' : 'border-transparent opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img src={img} alt={`${obra.nombre} vista ${i + 1}`} loading="lazy" className="h-full w-full object-cover" />
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {tab === 'videos' && videoCount > 0 && (
                  <motion.div
                    key="tab-videos"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="max-h-[70dvh] space-y-2.5 overflow-y-auto pr-1"
                  >
                    {(obra.videos || []).map((vid, idx) => (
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
                    {(obra.videosExternos || []).map((vid) => {
                      const isReel = /facebook\.com/.test(vid.url);
                      return (
                        <figure key={vid.url} className="overflow-hidden rounded-2xl bg-black">
                          <iframe
                            src={getEmbedUrl(vid.url)}
                            title={vid.titulo}
                            loading="lazy"
                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                            allowFullScreen
                            className={`w-full border-0 ${isReel ? 'mx-auto aspect-[9/16] max-h-[60dvh]' : 'aspect-video'}`}
                          />
                          <figcaption className="flex items-center justify-between gap-2 bg-[#0A4366] px-3 py-2 text-[11px] font-bold text-white">
                            <span className="truncate">{vid.titulo}</span>
                            <a
                              href={vid.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1 text-[#FFBF08] hover:underline"
                            >
                              {isReel ? 'Facebook' : 'YouTube'} <ExternalLink className="h-3 w-3" />
                            </a>
                          </figcaption>
                        </figure>
                      );
                    })}
                  </motion.div>
                )}

                {tab === 'antes' && obra.antesImagenes?.length > 0 && (
                  <motion.div
                    key="tab-antes"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="grid grid-cols-2 gap-2.5"
                  >
                    {obra.antesImagenes.map((img, idx) => (
                      <figure key={img} className="overflow-hidden rounded-2xl border border-white/20">
                        <img src={img} alt={`Estado anterior ${idx + 1} de ${obra.nombre}`} className="aspect-[4/3] w-full object-cover" />
                        <figcaption className="bg-[#DD0E22] px-2.5 py-1 text-center text-[11px] font-extrabold text-white">
                          Antes de la intervención #{idx + 1}
                        </figcaption>
                      </figure>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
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
                  <motion.button
                    whileHover={{ scale: 1.08, rotate: 90 }}
                    whileTap={{ scale: 0.92 }}
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar detalle de obra"
                    className="touch-target flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#126EA1]/10 text-[#072C45] transition-colors hover:bg-[#DD0E22] hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </motion.button>
                </div>

                {obra.enEjecucion && (
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#DD0E22]/12 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#DD0E22]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#DD0E22]" /> En ejecución
                  </span>
                )}

                {fichaBlocks.length > 0 ? (
                  <div className="mt-4 divide-y divide-[#126EA1]/15">
                    {fichaBlocks.map(({ id, Icon, titulo, texto }) => (
                      <div key={id} className="flex gap-3 py-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#126EA1]/10 text-[#126EA1]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h4 className="font-display text-sm font-extrabold text-[#072C45]">{titulo}</h4>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-700">{texto}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{obra.detalle}</p>
                )}

                <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#126EA1]/15 bg-white p-3.5 shadow-sm">
                    <dt className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[#126EA1]">
                      <Calendar className="h-3.5 w-3.5 text-[#CD621C]" /> Estado
                    </dt>
                    <dd className="mt-1 text-xs font-bold text-[#072C45]">{obra.estado}</dd>
                    {obra.fechas && (
                      <dd className="mt-1 text-[11px] leading-snug text-slate-600">{obra.fechas}</dd>
                    )}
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
                  {!obra.aQuienBeneficia && (
                    <div className="rounded-2xl border border-[#126EA1]/15 bg-white p-3.5 shadow-sm sm:col-span-2">
                      <dt className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[#126EA1]">
                        <Users className="h-3.5 w-3.5 text-[#DD0E22]" /> Beneficiarios
                      </dt>
                      <dd className="mt-1 text-xs font-semibold text-slate-700">{obra.beneficiarios}</dd>
                    </div>
                  )}
                </dl>

                {obra.fuentes?.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[11px] font-extrabold uppercase text-[#126EA1]">Fuentes y enlace visual</p>
                    <ul className="mt-1.5 space-y-1">
                      {obra.fuentes.map((f) => (
                        <li key={f.url}>
                          <a
                            href={f.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#126EA1] hover:text-[#DD0E22]"
                          >
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                            <span>{f.label}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#126EA1]/15 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#126EA1]">
                  <CheckCircle2 className="h-4 w-4 text-[#CD621C]" />
                  <span>Gestión Barranco 2023–2026</span>
                </span>
                <motion.a
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  href={`/?vista=geovisor&obra=${obra.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#126EA1] px-4 py-2 text-xs font-extrabold text-white shadow transition-colors hover:bg-[#0A4366]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#FFBF08]" />
                  <span>Ubicar en Geovisor 3D</span>
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </dialog>
  );
}
