import {
  PORTAL_BRAND,
  CONOCEME_DATA,
  OBRAS_BARRANCO,
  CIFRAS_DESTACADAS,
  CIFRAS_POR_SERVICIO,
  MEDIOS_BARRANCO,
  SOCIAL_LINKS
} from '@jessica-barranco/shared';

export function executeGetPortalData() {
  return {
    brand: PORTAL_BRAND,
    conoceme: CONOCEME_DATA,
    obras: OBRAS_BARRANCO,
    cifrasDestacadas: CIFRAS_DESTACADAS,
    cifrasPorServicio: CIFRAS_POR_SERVICIO,
    medios: MEDIOS_BARRANCO,
    redes: SOCIAL_LINKS
  };
}
