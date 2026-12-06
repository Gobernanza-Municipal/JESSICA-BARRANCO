import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function PreloaderView() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 650);
    const failSafe = setTimeout(() => setVisible(false), 2500);
    return () => {
      clearTimeout(t);
      clearTimeout(failSafe);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#072C45]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="flex flex-col items-center gap-3"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-[#126EA1] shadow-2xl ring-2 ring-[#FFBF08]">
              <motion.span
                animate={{ scale: [1, 1.85, 1], opacity: [0.65, 0, 0.65] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-7 w-7 rounded-full bg-[#FFBF08]/60"
              />
              <motion.span
                animate={{ scale: [0.95, 1.1, 0.95] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute h-5 w-5 rounded-full bg-[#FFBF08]"
              />
            </div>
            <p className="font-display text-sm font-extrabold tracking-wide text-[#FFFBF2]">
              Barranco · Gestión 2023–2026
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
