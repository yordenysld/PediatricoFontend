import type { AppDispatch } from '@global-state/store';
import type {
  UsuarioParametrosCrear,
  UsuarioParametrosActualizar,
  UsuarioParamtrosCambioContrasena,
  UsuarioParametrosListadoFiltradoUsuarioOrUsername,
} from 'src/hexagonal/Usuario/dominio/type';

import { userLandingAction } from './usuario-view-slice';

export function ActionUsuarioList(config: UsuarioParametrosListadoFiltradoUsuarioOrUsername) {
  return (dispatch: AppDispatch) => {
    dispatch(userLandingAction.fetchUsuarioListado(config));
  };
}

export function ActionCrearUsuario(config: UsuarioParametrosCrear) {
  return (dispatch: AppDispatch) => {
    dispatch(userLandingAction.fetchUsuarioCreate(config));
  };
}

export function ActionEditarUsuario(config: UsuarioParametrosActualizar) {
  return (dispatch: AppDispatch) => {
    dispatch(userLandingAction.fetchUsuarioUpdate(config));
  };
}

export function ActionUsuarioGet(config: string) {
  return (dispatch: AppDispatch) => {
    dispatch(userLandingAction.fetchUserGet({ id: config }));
  };
}

export function ActionUsuarioCambiadoLaContrasena(config: UsuarioParamtrosCambioContrasena) {
  return (dispatch: AppDispatch) => {
    dispatch(userLandingAction.fetchUsuarioChangePassword(config));
  };
}
