import React, { useState } from 'react';
import { BarrancoLeafletMapView } from './BarrancoLeafletMap.view.jsx';
import { BarrancoMapLibreView } from './BarrancoMapLibre.view.jsx';

export function BarrancoMapView(props) {
  const [engine, setEngine] = useState(props.defaultEngine || 'leaflet');

  if (engine === 'maplibre') {
    return <BarrancoMapLibreView {...props} onSwitchEngine={setEngine} />;
  }

  return <BarrancoLeafletMapView {...props} onSwitchEngine={setEngine} />;
}
