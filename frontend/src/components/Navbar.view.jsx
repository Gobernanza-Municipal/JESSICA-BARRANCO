import React, { useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#conoceme', label: 'Conóceme' },
  { href: '#impacto', label: 'Impacto' },
  { href: '#obras', label: 'Obras' },
  { href: '#cifras', label: 'Cifras' },
  { href: '#galeria', label: 'Galería' },
  { href: '#medios', label: 'Medios' },
  { href: '#hablemos', label: 'Hablemos' }
];

export function NavbarView() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#126EA1]/15 bg-[#FFFBF2]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#portada" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#126EA1] via-[#0A4366] to-[#CD621C] font-display text-lg font-black text-[#FFBF08] shadow-md">
            JV
          </span>
          <div className="leading-tight">
            <p className="text-sm font-extrabold text-[#072C45]">Jessica Vargas Gómez</p>
            <p className="text-[11px] font-bold text-[#126EA1]">Alcaldesa de Barranco · 2023–2026</p>
          </div>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-xs font-extrabold text-[#072C45] transition hover:bg-[#126EA1]/10 hover:text-[#126EA1]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/?vista=geovisor"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-[#126EA1] px-4 py-2 text-xs font-extrabold text-white shadow-md transition hover:bg-[#0A4366]"
          >
            <Compass className="h-3.5 w-3.5 text-[#FFBF08]" />
            <span>Geovisor 3D</span>
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          className="touch-target inline-flex items-center justify-center rounded-xl border border-[#126EA1]/20 bg-white p-2 text-[#072C45] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav aria-label="Menú móvil" className="border-t border-[#126EA1]/15 bg-[#FFFBF2] px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="touch-target flex items-center rounded-xl px-3 py-2 text-sm font-bold text-[#072C45] hover:bg-[#126EA1]/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/?vista=geovisor"
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#126EA1] px-4 py-2.5 text-sm font-extrabold text-white"
            >
              <Compass className="h-4 w-4 text-[#FFBF08]" />
              <span>Abrir Geovisor 3D de Barranco</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
