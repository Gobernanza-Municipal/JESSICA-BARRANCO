import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

const STORAGE_KEY = 'barranco_cookie_pref_v1';

export function CookieBannerView() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          key="cookie-banner"
          aria-label="Aviso de privacidad y cookies"
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 28, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-2xl border border-[#FFBF08]/40 bg-[#072C45]/95 p-4 text-white shadow-2xl backdrop-blur-md sm:flex sm:items-center sm:justify-between sm:gap-4"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FFBF08]" />
            <p className="text-xs leading-relaxed text-sky-100">
              Usamos cookies técnicas esenciales para ofrecerte una navegación fluida y segura en este portal ciudadano, conforme a la Ley N° 29733 de Protección de Datos Personales.
            </p>
          </div>
          <div className="mt-3 flex shrink-0 gap-2 sm:mt-0">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => handleChoice('essential')}
              className="rounded-full border border-white/25 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/10"
            >
              Solo esenciales
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => handleChoice('accepted')}
              className="rounded-full bg-[#FFBF08] px-4 py-2 text-xs font-extrabold text-[#072C45] hover:bg-[#ffe066]"
            >
              Aceptar
            </motion.button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
