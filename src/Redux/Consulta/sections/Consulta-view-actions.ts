import type { AppDispatch } from '@global-state/store';
import type {
  CrearConsulta,
  PaginacionConsultaParametre,
} from 'src/hexagonal/Consulta/dominio/types';

import { grabacionLandingAction } from './Consulta-view-slice';

export function ActionConsultaListados(config: PaginacionConsultaParametre) {
  return (dispatch: AppDispatch) => {
    dispatch(grabacionLandingAction.fetchConsultaList(config));
  };
}

export function ActionConsultaCreate(config: CrearConsulta) {
  return (dispatch: AppDispatch) => {
    dispatch(grabacionLandingAction.fetchConsultaCreate(config));
  };
}

export function ActionConsultaEliminar(config: string) {
  return (dispatch: AppDispatch) => {
    dispatch(grabacionLandingAction.fetchConsultaEliminar({ id: config }));
  };
}

export function ActionConsultaFinalizar(config: string) {
  return (dispatch: AppDispatch) => {
    dispatch(grabacionLandingAction.fetchConsultaFinalizar({ id: config }));
  };
}

export function ActionConsultaGet(config: string) {
  return (dispatch: AppDispatch) => {
    dispatch(grabacionLandingAction.fetchConsultaGet({ id: config }));
  };
}

export function ActionConsultaMedicos(config: string) {
  return (dispatch: AppDispatch) => {
    dispatch(grabacionLandingAction.fetchConsultaMedicos({ id: config }));
  };
}

export function ActionConsultaNext() {
  return (dispatch: AppDispatch) => {
    dispatch(grabacionLandingAction.fetchConsultaNext());
  };
}

export function ActionConsultaReatender(config: string) {
  return (dispatch: AppDispatch) => {
    dispatch(grabacionLandingAction.fetchConsultaReatender({ id: config }));
  };
}

export function ActionConsultaSetStandBy(config: string) {
  return (dispatch: AppDispatch) => {
    dispatch(grabacionLandingAction.fetchConsultaSetStandBy({ id: config }));
  };
}

export function ActionConsultaSetWaiting(config: string) {
  return (dispatch: AppDispatch) => {
    dispatch(grabacionLandingAction.fetchConsultaSetWaiting({ id: config }));
  };
}

export function ActionConsultaUpdate(config: CrearConsulta) {
  return (dispatch: AppDispatch) => {
    dispatch(grabacionLandingAction.fetchConsultaUpdate(config));
  };
}

export function ActionGrabacionCleanMessagesAndStatus() {
  return (dispatch: AppDispatch) => {
    dispatch(grabacionLandingAction.populateCleanMessagesAndStatus());
  };
}
