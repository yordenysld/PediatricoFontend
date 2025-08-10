import type { StatesLoad } from '@type/Generales/types';
import type { Usuario } from 'src/hexagonal/Usuario/dominio/UsuarioInterfaces';

export interface UserType {
  usuarioCurrect?: Usuario;
  usuarioList: Usuario[];
  total: number;
  status: StatesLoad;
  message: string;
}

export const defaultState: UserType = {
  usuarioCurrect: undefined,
  usuarioList: [],
  total: 0,
  status: 'idle',
  message: '',
};
