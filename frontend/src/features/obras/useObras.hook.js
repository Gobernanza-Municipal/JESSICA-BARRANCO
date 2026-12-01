import { useMemo, useState } from 'react';
import { OBRAS_BARRANCO } from '@jessica-barranco/shared';

export function useObras() {
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [modalObra, setModalObra] = useState(null);

  const categories = useMemo(
    () => ['Todas', ...Array.from(new Set(OBRAS_BARRANCO.map((o) => o.categoria)))],
    []
  );

  const filteredObras = useMemo(
    () =>
      activeCategory === 'Todas'
        ? OBRAS_BARRANCO
        : OBRAS_BARRANCO.filter((o) => o.categoria === activeCategory),
    [activeCategory]
  );

  return {
    categories,
    activeCategory,
    setActiveCategory,
    filteredObras,
    modalObra,
    openModal: setModalObra,
    closeModal: () => setModalObra(null)
  };
}
