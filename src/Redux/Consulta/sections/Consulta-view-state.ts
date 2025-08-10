import type { StatesLoad } from '@type/Generales/types';
import type { Consulta } from 'src/hexagonal/Consulta/dominio/ConsultaInterfaces';

export interface ConsultaType {
  consultalist: Consulta[];
  total: number;
  status: StatesLoad;
  message: string;
  consultaActual: Consulta | undefined;
  pagina: number;
  tamanoPorPagina: number;
}

export const defaultState: ConsultaType = {
  consultalist: [],
  total: 0,
  pagina: 0,
  tamanoPorPagina: 0,
  status: 'idle',
  message: '',
  consultaActual: undefined,
};
