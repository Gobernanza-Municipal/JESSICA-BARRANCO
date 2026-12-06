import React, { Suspense, lazy } from 'react';
import { MotionConfig } from 'motion/react';
import { ScrollProgressView } from './components/ScrollProgress.view.jsx';
import { PreloaderView } from './components/Preloader.view.jsx';
import { NavbarView } from './components/Navbar.view.jsx';
import { LegalFooterView } from './components/LegalFooter.view.jsx';
import { CookieBannerView } from './components/CookieBanner.view.jsx';
import { PortadaView } from './features/portada/index.js';
import { ConocemeView } from './features/conoceme/index.js';
import { ImpactoView } from './features/impacto/index.js';
import { ObrasView } from './features/obras/index.js';
import { CifrasView } from './features/cifras/index.js';
import { GaleriaView } from './features/galeria/index.js';
import { MediosView } from './features/medios/index.js';
import { HablemosView } from './features/hablemos/index.js';

const GeovisorPageView = lazy(() => import('./features/geovisor/GeovisorPage.view.jsx'));

function isGeovisorRoute() {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  const vista = params.get('vista');
  return (
    vista === 'geovisor' ||
    vista === 'mapa-3d' ||
    window.location.pathname === '/geovisor'
  );
}

export default function App() {
  if (isGeovisorRoute()) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense
          fallback={
            <div className="flex h-[100dvh] w-screen items-center justify-center bg-[#072C45] text-sm font-extrabold text-[#FFBF08]">
              Cargando Geovisor 3D de Barranco...
            </div>
          }
        >
          <GeovisorPageView />
        </Suspense>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressView />
      <PreloaderView />
      <NavbarView />
      <main id="contenido-principal">
        <PortadaView />
        <ConocemeView />
        <ImpactoView />
        <ObrasView />
        <CifrasView />
        <GaleriaView />
        <MediosView />
        <HablemosView />
      </main>
      <LegalFooterView />
      <CookieBannerView />
    </MotionConfig>
  );
}
