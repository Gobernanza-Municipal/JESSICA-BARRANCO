import React, { useEffect, useState } from 'react';

export function PreloaderView() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 650);
    const failSafe = setTimeout(() => setHidden(true), 2500);
    return () => {
      clearTimeout(t);
      clearTimeout(failSafe);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#072C45] transition-opacity duration-500"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-[#126EA1] shadow-2xl ring-2 ring-[#FFBF08]">
          <span className="h-7 w-7 animate-ping rounded-full bg-[#FFBF08]/50" />
          <span className="absolute h-5 w-5 rounded-full bg-[#FFBF08]" />
        </div>
        <p className="font-display text-sm font-extrabold tracking-wide text-[#FFFBF2]">
          Barranco · Gestión 2023–2026
        </p>
      </div>
    </div>
  );
}
