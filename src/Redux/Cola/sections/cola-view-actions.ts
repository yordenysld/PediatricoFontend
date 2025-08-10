import type { AppDispatch } from '@global-state/store';
import type {
  ColaParametrosCrear,
  ColasParametrosSetPrioridad,
  ColasParametrosListadoFiltradoPorCIoNombrePaciente,
} from 'src/hexagonal/Cola/dominio/type';

import { colaLandingAction } from './cola-view-slice';

export function ActionColasActivas(config: ColasParametrosListadoFiltradoPorCIoNombrePaciente) {
  return (dispatch: AppDispatch) => {
    dispatch(colaLandingAction.fetchColaList(config));
  };
}

export function ActionColaCreate(config: ColaParametrosCrear) {
  return (dispatch: AppDispatch) => {
    dispatch(colaLandingAction.fetchColaEdictOrAdd(config));
  };
}

export function ActionGetCola(config: string) {
  return (dispatch: AppDispatch) => {
    dispatch(colaLandingAction.fetchGet(config));
  };
}

export function ActionColaDescartar(config: string) {
  return (dispatch: AppDispatch) => {
    dispatch(colaLandingAction.fetchColaDescartar({ id: config }));
  };
}

export function ActionColaNext() {
  return (dispatch: AppDispatch) => {
    dispatch(colaLandingAction.fetchColaNextCola());
  };
}

export function ActionColaGet(config: string) {
  return (dispatch: AppDispatch) => {
    dispatch(colaLandingAction.fetchGet(config));
  };
}

export function ActionSetPriority(config: ColasParametrosSetPrioridad) {
  return (dispatch: AppDispatch) => {
    dispatch(colaLandingAction.fetchColaSetPrioridad(config));
  };
}
