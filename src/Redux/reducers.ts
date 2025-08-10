// eslint-disable-next-line import/no-extraneous-dependencies
import { combineReducers } from 'redux';
import colaReduces from '@global-state/Cola/reducers';
import authsReduces from '@global-state/auth/reducers';
import usarioReduces from '@global-state/usuario/reducers';
import ConsultaReduces from '@global-state/Consulta/reducers';
import GestionGeneralReduces from '@global-state/GestionGeneral/reducers';

// `combineSlices` automatically combines the reducers using
// their `reducerPath`s; therefore, we no longer need to call `combineReducers`.
// If you want to use `combineSlices` instead of `combineReducers`, you must try.
// The line below is an example of how to use it:
// e.g., const rootReducer = combineSlices(xSlice, ySlice, zSlice);

export const rootReducer = combineReducers({
  auths: authsReduces,
  cola: colaReduces,
  consulta: ConsultaReduces,
  usuario: usarioReduces,
  gestiongeneral: GestionGeneralReduces,
});
