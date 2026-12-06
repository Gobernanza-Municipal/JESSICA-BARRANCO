import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, Compass, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { PORTAL_BRAND } from '@jessica-barranco/shared';

const HERO_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 }
  }
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
  }
};

export function PortadaView() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <section
      ref={sectionRef}
      id="portada"
      aria-labelledby="portada-title"
      className="relative overflow-hidden bg-[#0A4366] text-white"
    >
      {/* Fondo fotográfico real del Puente de los Suspiros + gradiente cálido con parallax Motion */}
      <div className="absolute inset-0">
        <motion.img
          style={{ y: bgY }}
          src={PORTAL_BRAND.heroFondoUrl}
          alt="Puente de los Suspiros renovado en Barranco"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="h-[115%] w-full object-cover object-center opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#072C45]/92 via-[#126EA1]/82 to-[#CD621C]/72"
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1], opacity: [0.24, 0.34, 0.24] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#FFBF08]/25 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.1, 1], opacity: [0.18, 0.28, 0.18] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#DD0E22]/20 blur-3xl"
        />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-end gap-5 px-4 pt-8 sm:grid-cols-12 sm:gap-6 sm:px-6 lg:gap-8 lg:pt-10">
        <motion.div
          variants={HERO_CONTAINER}
          initial="hidden"
          animate="visible"
          className="pb-4 sm:col-span-7 sm:pb-8 sm:pt-2 lg:pb-10 lg:pt-4"
        >
          <motion.div
            variants={HERO_ITEM}
            className="inline-flex items-center gap-2 rounded-full border border-[#FFBF08]/50 bg-[#072C45]/60 px-3.5 py-1 text-[11px] font-extrabold tracking-wide text-[#FFBF08] backdrop-blur-md sm:text-xs"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{PORTAL_BRAND.alcaldesa} · {PORTAL_BRAND.cargo} · {PORTAL_BRAND.periodo}</span>
          </motion.div>

          <motion.h1
            variants={HERO_ITEM}
            id="portada-title"
            className="font-display mt-3.5 text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {PORTAL_BRAND.lemaPortada}
          </motion.h1>

          <motion.p
            variants={HERO_ITEM}
            className="mt-3 max-w-lg text-sm font-medium leading-relaxed text-sky-50/95 lg:text-base"
          >
            {PORTAL_BRAND.bajadaPortada}
          </motion.p>

          <motion.div variants={HERO_ITEM} className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              href="#impacto"
              className="touch-target inline-flex items-center gap-2 rounded-full bg-[#FFBF08] px-5 py-2.5 text-xs font-extrabold text-[#072C45] shadow-xl ring-2 ring-white/70 transition-colors hover:bg-[#ffd24d] lg:px-6 lg:py-3 lg:text-sm"
            >
              <span>{PORTAL_BRAND.ctaPrincipal}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              href="/?vista=geovisor"
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/12 px-4 py-2.5 text-xs font-extrabold text-white backdrop-blur-md transition-colors hover:bg-white/22 lg:px-5 lg:py-3 lg:text-sm"
            >
              <Compass className="h-4 w-4 text-[#FFBF08]" aria-hidden="true" />
              <span>Abrir Geovisor 3D</span>
            </motion.a>
          </motion.div>

          <motion.div
            variants={HERO_ITEM}
            className="mt-5 grid max-w-md grid-cols-3 gap-2.5 border-t border-white/20 pt-4"
          >
            <div>
              <p className="font-display text-xl font-black text-[#FFBF08] lg:text-2xl">28</p>
              <p className="text-[10px] font-bold text-sky-100/90 lg:text-[11px]">Alarmas reactivadas</p>
            </div>
            <div>
              <p className="font-display text-xl font-black text-[#FFBF08] lg:text-2xl">21</p>
              <p className="text-[10px] font-bold text-sky-100/90 lg:text-[11px]">Espacios recuperados</p>
            </div>
            <div>
              <p className="font-display text-xl font-black text-[#FFBF08] lg:text-2xl">24/7</p>
              <p className="text-[10px] font-bold text-sky-100/90 lg:text-[11px]">Centro de Monitoreo</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Retrato oficial de Jessica Vargas Gómez al costado incluso al 50% de pantalla */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center sm:col-span-5 sm:items-end sm:justify-center"
        >
          <div className="relative w-full max-w-[280px] sm:max-w-[300px] lg:max-w-[340px]">
            <div
              aria-hidden="true"
              className="absolute inset-x-4 bottom-0 top-8 rounded-t-[130px] bg-gradient-to-b from-[#FFBF08]/35 via-[#CD621C]/30 to-[#126EA1]/60 blur-sm ring-1 ring-white/30"
            />
            <img
              src={PORTAL_BRAND.retratoUrl}
              alt="Retrato oficial de Jessica Vargas Gómez, Alcaldesa de Barranco"
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="relative z-10 mx-auto max-h-[340px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(7,44,69,0.55)] sm:max-h-[370px] lg:max-h-[430px]"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-2.5 left-1.5 right-1.5 z-20 flex items-center justify-between gap-2 rounded-2xl border border-white/25 bg-[#072C45]/88 px-3 py-2 backdrop-blur-md"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold lg:text-xs">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FFBF08]" />
                <span className="truncate">Barranco · Ciudad Heroica</span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#DD0E22] px-2 py-0.5 text-[10px] font-extrabold uppercase text-white">
                <ShieldCheck className="h-3 w-3" /> 2023–2026
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
