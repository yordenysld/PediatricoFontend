import type { MapRef, MapLib, MapProps } from 'react-map-gl';

import MapGL from 'react-map-gl';
import mapboxgl from 'mapbox-gl';
import { forwardRef } from 'react';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

export const Map = forwardRef<MapRef, MapProps>(({ ...other }, ref) => (
  <MapGL
    ref={ref}
    mapLib={mapboxgl as MapLib<any>}
    mapboxAccessToken={CONFIG.mapbox.apiKey}
    // s{...other}
  />
));
