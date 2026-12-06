import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgressView() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left pointer-events-none bg-gradient-to-r from-[#126EA1] via-[#FFBF08] via-60% to-[#DD0E22]"
    />
  );
}
