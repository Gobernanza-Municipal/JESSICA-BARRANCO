import React, { useRef, useState } from 'react';
import { Shield, X } from 'lucide-react';
import { PORTAL_BRAND, SOCIAL_LINKS } from '@jessica-barranco/shared';
import { useDialogControl } from '../core/hooks/useDialogFallback.js';
import { SocialIcon } from './SocialIcon.view.jsx';

export function LegalFooterView() {
  const [legalOpen, setLegalOpen] = useState(false);
  const dialogRef = useRef(null);
  useDialogControl(dialogRef, legalOpen, () => setLegalOpen(false));

  return (
    <footer className="border-t-4 border-[#FFBF08] bg-[#072C45] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-extrabold text-[#FFBF08]">
              {PORTAL_BRAND.alcaldesa}
            </p>
            <p className="mt-1 text-xs font-bold text-sky-200">
              {PORTAL_BRAND.cargo} · {PORTAL_BRAND.periodo}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-sky-100/80">
              {PORTAL_BRAND.lemaPortada}. Portal informativo de obras, resultados por servicio, geovisor distrital y contacto ciudadano.
            </p>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#FFBF08]">
              Secciones del portal
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-sky-100/85">
              <li><a href="#conoceme" className="hover:text-[#FFBF08]">Conóceme</a></li>
              <li><a href="#impacto" className="hover:text-[#FFBF08]">Impacto en tu barrio</a></li>
              <li><a href="#obras" className="hover:text-[#FFBF08]">Catálogo de obras</a></li>
              <li><a href="#cifras" className="hover:text-[#FFBF08]">Barranco en cifras</a></li>
              <li><a href="#galeria" className="hover:text-[#FFBF08]">Galería multimedia</a></li>
              <li><a href="/?vista=geovisor" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFBF08]">Geovisor 3D</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#FFBF08]">
              Canales oficiales y Transparencia
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${s.label} — ${s.handle}`}
                  aria-label={`${s.label} — ${s.handle}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:scale-105 hover:border-[#FFBF08] hover:bg-[#FFBF08] hover:text-[#072C45]"
                >
                  <SocialIcon id={s.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setLegalOpen(true)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-bold text-[#FFBF08] hover:bg-white/10"
            >
              <Shield className="h-3.5 w-3.5" />
              <span>Centro Legal y Privacidad (Ley N° 29733)</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-[11px] text-sky-200/75 sm:flex-row">
          <p>© 2026 Portal de Gestión Municipal · Barranco, Lima, Perú.</p>
          <p>Cumplimiento Ley N° 29733 · Accesibilidad WCAG 2.1 AA/AAA</p>
        </div>
      </div>

      <dialog ref={dialogRef} closedby="any" aria-labelledby="legal-modal-title">
        <div className="max-w-xl rounded-3xl bg-[#FFFBF2] p-6 text-[#072C45] shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <h3 id="legal-modal-title" className="font-display text-xl font-extrabold">
              Centro Legal y Aviso de Privacidad
            </h3>
            <button
              type="button"
              onClick={() => setLegalOpen(false)}
              aria-label="Cerrar centro legal"
              className="rounded-full bg-[#126EA1]/10 p-2 hover:bg-[#DD0E22] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-700">
            <p>
              <strong>Protección de Datos Personales (Ley N° 29733):</strong> Los datos proporcionados en el formulario «Hablemos» se emplean exclusivamente para atender consultas y remitir información sobre actividades y obras en Barranco.
            </p>
            <p>
              <strong>Derechos ARCO:</strong> Puedes solicitar en cualquier momento el acceso, rectificación, cancelación u oposición de tus datos personales mediante nuestros canales oficiales.
            </p>
            <p>
              <strong>Términos de Uso:</strong> El contenido fotográfico, audiovisual y georreferenciado corresponde a la difusión informativa de la gestión municipal 2023–2026.
            </p>
          </div>
        </div>
      </dialog>
    </footer>
  );
}
