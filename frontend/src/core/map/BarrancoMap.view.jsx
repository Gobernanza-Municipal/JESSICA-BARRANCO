import React, { useState } from 'react';
import { BarrancoLeafletMapView } from './BarrancoLeafletMap.view.jsx';
import { BarrancoMapLibreView } from './BarrancoMapLibre.view.jsx';

export function BarrancoMapView(props) {
  const [engine, setEngine] = useState(props.defaultEngine || 'maplibre');
  const [showLabels, setShowLabels] = useState(true);
  const [showTopo, setShowTopo] = useState(true);
  const [showAmbient, setShowAmbient] = useState(true);

  const sharedProps = {
    ...props,
    showLabels,
    onToggleLabels: () => setShowLabels((v) => !v),
    showTopo,
    onToggleTopo: () => setShowTopo((v) => !v),
    showAmbient,
    onToggleAmbient: () => setShowAmbient((v) => !v),
    onSwitchEngine: setEngine
  };

  if (engine === 'maplibre') {
    return <BarrancoMapLibreView {...sharedProps} />;
  }

  return <BarrancoLeafletMapView {...sharedProps} />;
}
