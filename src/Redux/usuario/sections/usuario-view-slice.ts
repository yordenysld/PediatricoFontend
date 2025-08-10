import type { PayloadAction } from '@reduxjs/toolkit';
import type { Usuario } from 'src/hexagonal/Usuario/dominio/UsuarioInterfaces';
import type {
  UsuarioParametrosCrear,
  UsuarioRespuestaListado,
  UsuarioParametrosActualizar,
  UsuarioParamtrosCambioContrasena,
  UsuarioParametrosListadoFiltradoUsuarioOrUsername,
} from 'src/hexagonal/Usuario/dominio/type';

import { createAppSlice } from '@global-state/create-app-slice';

import gestionUsuarioGestion from 'src/hexagonal/Usuario/dependencia';

import { defaultState } from './usuario-view-state';

import type { UserType } from './usuario-view-state';

const initialState: UserType = defaultState;

export const userLandingSlice = createAppSlice({
  name: 'userLanding',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: (create) => ({
    populateUserActual: create.reducer((state, action: PayloadAction<Usuario>) => {
      state.usuarioCurrect = { ...action.payload };
    }),
    fetchFailure: create.reducer((state, action: PayloadAction<string>) => {
      state.message = action.payload;
      state.status = 'error';
    }),
    fetchUserGet: create.asyncThunk(
      async (config: { id: string }, { dispatch }) => {
        try {
          const result = await gestionUsuarioGestion.UsuarioCasosGestion.run_obtener(config.id);
          // Dispatch the populateModels action with the result
          dispatch(userLandingAction.populateUserActual(result.data as Usuario));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(userLandingAction.fetchFailure(error));
        }

        // The value we return becomes the `fulfilled` action payload
        // return result;
      },
      {
        pending: (state, action) => {
          state.status = 'load'; // Set loading status for the specific category
        },
        rejected: (state, action) => {
          state.status = 'error'; // Set loading status for the specific category
        },
        fulfilled: (state, action) => {
          state.status = 'succefull';
          state.message = 'El usuario ha sido obtenido perfectamente';
        },
      }
    ),
    populateUsuarioListado: create.reducer(
      (state, action: PayloadAction<UsuarioRespuestaListado>) => {
        state.usuarioList = [...action.payload.items];
        state.total = action.payload.total_page;
      }
    ),
    fetchUsuarioListado: create.asyncThunk(
      async (config: UsuarioParametrosListadoFiltradoUsuarioOrUsername, { dispatch }) => {
        try {
          const result = await gestionUsuarioGestion.UsuarioCasosLista.run(config);
          // Dispatch the populateModels action with the result
          dispatch(userLandingAction.populateUsuarioListado(result.data));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(userLandingAction.fetchFailure(error));
        }
      },
      {
        pending: (state, action) => {
          state.status = 'load'; // Set loading status for the specific category
        },
        rejected: (state, action) => {
          state.status = 'error'; // Set loading status for the specific category
        },
        fulfilled: (state, action) => {
          state.status = 'succefull';
          state.message = 'El usuario ha sido obtenido perfectamente';
        },
      }
    ),
    fetchUsuarioChangePassword: create.asyncThunk(
      async (config: UsuarioParamtrosCambioContrasena, { dispatch }) => {
        try {
          await gestionUsuarioGestion.UsuarioCasosCambioContrasena.run(config);
          // Dispatch the populateModels action with the result
          // dispatch(userLandingAction.populateUsuarioChangePassword(result.data));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(userLandingAction.fetchFailure(error));
        }
      },
      {
        pending: (state, action) => {
          state.status = 'load'; // Set loading status for the specific category
        },
        rejected: (state, action) => {
          state.status = 'error'; // Set loading status for the specific category
        },
        fulfilled: (state, action) => {
          state.status = 'succefull';
          state.message = 'El usuario ha cambiado correctamente la clave de acceso';
        },
      }
    ),
    fetchUsuarioCreate: create.asyncThunk(
      async (config: UsuarioParametrosCrear, { dispatch }) => {
        try {
          await gestionUsuarioGestion.UsuarioCasosGestion.run_adicionar(config);
          // Dispatch the populateModels action with the result
          // dispatch(userLandingAction.populateUsuarioChangePassword(result.data));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(userLandingAction.fetchFailure(error));
        }
      },
      {
        pending: (state, action) => {
          state.status = 'load'; // Set loading status for the specific category
        },
        rejected: (state, action) => {
          state.status = 'error'; // Set loading status for the specific category
        },
        fulfilled: (state, action) => {
          state.status = 'succefull';
          state.message = 'Sea creado correctamente los usuario';
        },
      }
    ),
    fetchUsuarioUpdate: create.asyncThunk(
      async (config: UsuarioParametrosActualizar, { dispatch }) => {
        try {
          await gestionUsuarioGestion.UsuarioCasosGestion.run_actualizar(config);
          // Dispatch the populateModels action with the result
          // dispatch(userLandingAction.populateUsuarioChangePassword(result.data));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(userLandingAction.fetchFailure(error));
        }
      },
      {
        pending: (state, action) => {
          state.status = 'load'; // Set loading status for the specific category
        },
        rejected: (state, action) => {
          state.status = 'error'; // Set loading status for the specific category
        },
        fulfilled: (state, action) => {
          state.status = 'succefull';
          state.message = 'Sea ha actuaizado correctamente los usuario';
        },
      }
    ),
  }),
});

export const userLandingAction = userLandingSlice.actions;
export default userLandingSlice.reducer;
