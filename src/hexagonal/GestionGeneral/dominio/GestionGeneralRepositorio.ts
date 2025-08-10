import type {
  RespuestaAPI,
  GestionGenerica,
} from 'src/hexagonal/compartir/dominio/compartirInterfaces';

import type { ParametroGeneral } from './types';

export interface GestionGeneralRepositories extends GestionGenerica {
  API_General(config: ParametroGeneral<any>): Promise<RespuestaAPI<any>>;
  obtener1(config: ParametroGeneral<any>): Promise<RespuestaAPI<any>>;
}
