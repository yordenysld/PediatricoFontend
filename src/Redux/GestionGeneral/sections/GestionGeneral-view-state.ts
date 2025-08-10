import type { StatesLoad } from '@type/Generales/types';

import type { TipoGeneral } from '../../../hexagonal/GestionGeneral/dominio/types';

export interface GestionGeneralStatus {
  elementoActual?: TipoGeneral;
  elementoList: TipoGeneral[];
  paginacion: {
    total: number;
    pagina: number;
    tamanoPagina: number;
  };
  status: StatesLoad;
  message: string;
}

export const defaultState: GestionGeneralStatus = {
  elementoActual: undefined,
  elementoList: [],
  paginacion: {
    pagina: 0,
    tamanoPagina: 0,
    total: 0,
  },
  status: 'idle',
  message: '',
};
