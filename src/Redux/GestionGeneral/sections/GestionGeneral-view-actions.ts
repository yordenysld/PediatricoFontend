import type { AppDispatch } from '@global-state/store';
import type { PaginacionConsultaParametre } from 'src/hexagonal/Consulta/dominio/types';
import type { TipoGeneral, ParametroGeneral } from 'src/hexagonal/GestionGeneral/dominio/types';

import { GestionGeneralAction } from './GestionGeneral-view-slice';

export function ActionGenerarList(config: ParametroGeneral<PaginacionConsultaParametre>) {
  return (dispatch: AppDispatch) => {
    dispatch(GestionGeneralAction.fetchElementoList(config));
  };
}

export function ActionEditarOrAddElemento(config: ParametroGeneral<TipoGeneral>) {
  return (dispatch: AppDispatch) => {
    dispatch(GestionGeneralAction.fetchEditarOrAddUsuario(config));
  };
}

export function ActionGetElemento(config: ParametroGeneral<TipoGeneral>) {
  return (dispatch: AppDispatch) => {
    dispatch(GestionGeneralAction.fetchObtener(config));
  };
}

export function ActionUsuarioEliminar(config: ParametroGeneral<TipoGeneral>) {
  return (dispatch: AppDispatch) => {
    dispatch(GestionGeneralAction.fetchObtener(config));
  };
}

export function ActionUsuarioCleanMessagesAndStatus() {
  return (dispatch: AppDispatch) => {
    dispatch(GestionGeneralAction.populateCleanMessagesAndStatus());
  };
}
