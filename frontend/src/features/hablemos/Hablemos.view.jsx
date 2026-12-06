import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, MessageSquareHeart, Send } from 'lucide-react';
import { SOCIAL_LINKS } from '@jessica-barranco/shared';
import { Reveal } from '../../components/Reveal.view.jsx';
import { SocialIcon } from '../../components/SocialIcon.view.jsx';
import { useHablemos } from './useHablemos.hook.js';

export function HablemosView() {
  const { form, submitting, status, updateField, handleSubmit } = useHablemos();

  return (
    <section
      id="hablemos"
      aria-labelledby="hablemos-title"
      className="below-fold-section relative overflow-hidden bg-gradient-to-br from-[#0A4366] via-[#126EA1] to-[#CD621C] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFBF08] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#072C45]">
              <MessageSquareHeart className="h-3.5 w-3.5" />
              <span>07 · HABLEMOS</span>
            </span>
            <h2 id="hablemos-title" className="font-display mt-3 text-3xl font-black text-white sm:text-5xl">
              Sigamos en contacto, Barranco
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-sky-50/95 sm:text-base">
              Déjanos tu contacto para recibir información sobre las obras, actividades culturales, programas deportivos y novedades de Barranco.
            </p>

            <div className="mt-7 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#FFBF08]">
                Síguenos en redes oficiales
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((s) => (
                  <motion.a
                    key={s.id}
                    whileHover={{ scale: 1.06, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${s.label} (${s.handle})`}
                    aria-label={`${s.label} — ${s.handle}`}
                    className="touch-target inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/12 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:border-[#FFBF08] hover:bg-[#FFBF08] hover:text-[#072C45]"
                  >
                    <SocialIcon id={s.id} className="h-4 w-4 shrink-0" />
                    <span>{s.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/25 bg-[#FFFBF2] p-6 text-[#072C45] shadow-2xl sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contacto-nombre" className="block text-xs font-extrabold text-[#072C45]">
                    Nombre completo *
                  </label>
                  <input
                    id="contacto-nombre"
                    type="text"
                    required
                    value={form.nombre}
                    onChange={(e) => updateField('nombre', e.target.value)}
                    placeholder="Ej. María Fernández"
                    className="mt-1.5 w-full rounded-xl border border-[#126EA1]/25 bg-white px-4 py-3 text-sm outline-none focus:border-[#126EA1] focus:ring-2 focus:ring-[#126EA1]/20"
                  />
                </div>
                <div>
                  <label htmlFor="contacto-medio" className="block text-xs font-extrabold text-[#072C45]">
                    Correo o celular *
                  </label>
                  <input
                    id="contacto-medio"
                    type="text"
                    required
                    value={form.contacto}
                    onChange={(e) => updateField('contacto', e.target.value)}
                    placeholder="correo@ejemplo.pe o 999 888 777"
                    className="mt-1.5 w-full rounded-xl border border-[#126EA1]/25 bg-white px-4 py-3 text-sm outline-none focus:border-[#126EA1] focus:ring-2 focus:ring-[#126EA1]/20"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contacto-mensaje" className="block text-xs font-extrabold text-[#072C45]">
                  Mensaje (opcional)
                </label>
                <textarea
                  id="contacto-mensaje"
                  rows={3}
                  value={form.mensaje}
                  onChange={(e) => updateField('mensaje', e.target.value)}
                  placeholder="Cuéntanos en qué sector de Barranco vives o qué información deseas recibir..."
                  className="mt-1.5 w-full rounded-xl border border-[#126EA1]/25 bg-white px-4 py-3 text-sm outline-none focus:border-[#126EA1] focus:ring-2 focus:ring-[#126EA1]/20"
                />
              </div>

              {/* Doble casilla individual obligatoria (Ley N° 29733) */}
              <div className="mt-4 space-y-2.5 text-xs text-slate-700">
                <label className="flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={form.aceptaTerminos}
                    onChange={(e) => updateField('aceptaTerminos', e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#126EA1]"
                  />
                  <span>Acepto los Términos de Uso del portal ciudadano. *</span>
                </label>
                <label className="flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={form.aceptaPrivacidad}
                    onChange={(e) => updateField('aceptaPrivacidad', e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#126EA1]"
                  />
                  <span>
                    Acepto el Aviso de Privacidad y el tratamiento de mis datos conforme a la Ley N° 29733. *
                  </span>
                </label>
              </div>

              <AnimatePresence mode="wait">
                {status.text && (
                  <motion.div
                    key={status.text}
                    role="status"
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                    className={`mt-4 flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold ${
                      status.type === 'success'
                        ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                        : 'bg-red-50 text-[#DD0E22] ring-1 ring-red-200'
                    }`}
                  >
                    {status.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                    <span>{status.text}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                whileHover={{ scale: submitting ? 1 : 1.02 }}
                whileTap={{ scale: submitting ? 1 : 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                type="submit"
                disabled={submitting}
                className="touch-target mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#126EA1] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition-colors hover:bg-[#072C45] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4 text-[#FFBF08]" />
                <span>{submitting ? 'Enviando...' : 'Enviar contacto'}</span>
              </motion.button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
