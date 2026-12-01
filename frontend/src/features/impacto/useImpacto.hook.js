import { useState } from 'react';
import { OBRAS_BARRANCO } from '@jessica-barranco/shared';

export function useImpacto() {
  const [selectedId, setSelectedId] = useState(OBRAS_BARRANCO[0].id);
  const [modalObra, setModalObra] = useState(null);

  const selectedObra = OBRAS_BARRANCO.find((o) => o.id === selectedId) || OBRAS_BARRANCO[0];

  const handleSelectAndPreview = (id) => {
    setSelectedId(id);
  };

  return {
    obras: OBRAS_BARRANCO,
    selectedId,
    selectedObra,
    setSelectedId: handleSelectAndPreview,
    modalObra,
    openModal: setModalObra,
    closeModal: () => setModalObra(null)
  };
}
