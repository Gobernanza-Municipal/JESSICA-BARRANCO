import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Compass, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#conoceme', id: 'conoceme', label: 'Conóceme' },
  { href: '#impacto', id: 'impacto', label: 'Impacto' },
  { href: '#obras', id: 'obras', label: 'Obras' },
  { href: '#cifras', id: 'cifras', label: 'Cifras' },
  { href: '#galeria', id: 'galeria', label: 'Galería' },
  { href: '#medios', id: 'medios', label: 'Medios' },
  { href: '#hablemos', id: 'hablemos', label: 'Hablemos' }
];

export function NavbarView() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#126EA1]/15 bg-[#FFFBF2]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <motion.a
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href="#portada"
          onClick={() => setActiveSection('')}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#126EA1] via-[#0A4366] to-[#CD621C] font-display text-lg font-black text-[#FFBF08] shadow-md">
            JV
          </span>
          <div className="leading-tight">
            <p className="text-sm font-extrabold text-[#072C45]">Jessica Vargas Gómez</p>
            <p className="text-[11px] font-bold text-[#126EA1]">Alcaldesa de Barranco · 2023–2026</p>
          </div>
        </motion.a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveSection(link.id)}
                className={`relative rounded-full px-3.5 py-2 text-xs font-extrabold transition-colors ${
                  isActive ? 'text-[#126EA1]' : 'text-[#072C45] hover:text-[#126EA1]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#126EA1]/12 ring-1 ring-[#126EA1]/20"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
          <motion.a
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            href="/?vista=geovisor"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-[#126EA1] px-4 py-2 text-xs font-extrabold text-white shadow-md transition-colors hover:bg-[#0A4366]"
          >
            <Compass className="h-3.5 w-3.5 text-[#FFBF08]" />
            <span>Geovisor 3D</span>
          </motion.a>
        </nav>

        <motion.button
          whileTap={{ scale: 0.92 }}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          className="touch-target inline-flex items-center justify-center rounded-xl border border-[#126EA1]/20 bg-white p-2 text-[#072C45] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            key="mobile-nav"
            aria-label="Menú móvil"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#126EA1]/15 bg-[#FFFBF2] lg:hidden"
          >
            <div className="flex flex-col gap-1.5 px-4 py-3">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.2 }}
                  onClick={() => {
                    setActiveSection(link.id);
                    setOpen(false);
                  }}
                  className={`touch-target flex items-center rounded-xl px-3 py-2 text-sm font-bold ${
                    activeSection === link.id
                      ? 'bg-[#126EA1]/12 text-[#126EA1]'
                      : 'text-[#072C45] hover:bg-[#126EA1]/10'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                whileTap={{ scale: 0.97 }}
                href="/?vista=geovisor"
                target="_blank"
                rel="noopener noreferrer"
                className="touch-target mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#126EA1] px-4 py-2.5 text-sm font-extrabold text-white"
              >
                <Compass className="h-4 w-4 text-[#FFBF08]" />
                <span>Abrir Geovisor 3D de Barranco</span>
              </motion.a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
