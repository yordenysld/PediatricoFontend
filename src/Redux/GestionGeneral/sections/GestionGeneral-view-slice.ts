import type { PayloadAction } from '@reduxjs/toolkit';
import type { PaginatedResponse } from '@type/Parametros/parameter';
import type { PaginacionConsultaParametre } from 'src/hexagonal/Consulta/dominio/types';

import { createAppSlice } from '@global-state/create-app-slice';

import GestionGeneral from 'src/hexagonal/GestionGeneral/dependencia';

import { defaultState } from './GestionGeneral-view-state';

import type { GestionGeneralStatus } from './GestionGeneral-view-state';
import type {
  TipoGeneral,
  ParametroGeneral,
} from '../../../hexagonal/GestionGeneral/dominio/types';

const initialState: GestionGeneralStatus = defaultState;

export const GestionGeneralLandingSlice = createAppSlice({
  name: 'gestionGeneral',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: (create) => ({
    populateElementoActual: create.reducer((state, action: PayloadAction<TipoGeneral>) => {
      const config = action.payload;
      state.elementoActual = { ...config };
    }),
    populateElementoListado: create.reducer(
      (state, action: PayloadAction<PaginatedResponse<TipoGeneral>>) => {
        state.elementoList = [...action.payload.data];
        state.paginacion.pagina = action.payload.pagina;
        state.paginacion.total = action.payload.total;
      }
    ),
    fetchFailure: create.reducer((state, action: PayloadAction<string>) => {
      state.status = 'error';
      state.message = action.payload;
    }),
    populateCleanMessagesAndStatus: create.reducer((state) => {
      state.status = 'idle';
      state.message = '';
    }),
    fetchActionGenerico: create.asyncThunk(
      async (config: ParametroGeneral<any>, { dispatch }) => {
        try {
          return await GestionGeneral.GestionGeneralCasoT.run_API_General(config);
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(GestionGeneralAction.fetchFailure(error));
          return error;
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
          state.status = 'succefull'; // Set loading status for the specific category
        },
      }
    ),
    fetchObtener: create.asyncThunk(
      async (config: ParametroGeneral<TipoGeneral>, { dispatch }) => {
        try {
          const result = await GestionGeneral.GestionGeneralCasoT.run_obtener(config);
          // Dispatch the populateModels action with the result
          dispatch(GestionGeneralAction.populateElementoActual(result.data));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(GestionGeneralAction.fetchFailure(error));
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
          state.status = 'succefull'; // Set loading status for the specific category
        },
      }
    ),
    fetchEditarOrAddUsuario: create.asyncThunk(
      async (config: ParametroGeneral<TipoGeneral>, { dispatch }) => {
        try {
          if (config.id) await GestionGeneral.GestionGeneralCasoT.run_actualizar(config);
          else await GestionGeneral.GestionGeneralCasoT.run_adicional(config);
          // Dispatch the populateModels action with the result
          dispatch(GestionGeneralAction.fetchPreLoad(`/${config.url.split('/')[0]}`));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(GestionGeneralAction.fetchFailure(error));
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
        },
      }
    ),
    fetchPreLoad: create.asyncThunk(
      async (config: string, { dispatch, getState }) => {
        try {
          const state = getState() as unknown as GestionGeneralStatus;
          dispatch(
            GestionGeneralAction.fetchElementoList({
              data: { page: state.paginacion.pagina, per_page: state.paginacion.tamanoPagina },
              url: `${config}`,
            })
          );
          // Dispatch the populateModels action with the result
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(GestionGeneralAction.fetchFailure(error));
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
          state.status = 'succefull'; // Set loading status for the specific category
        },
      }
    ),
    fetchEliminar: create.asyncThunk(
      async (config: ParametroGeneral<TipoGeneral>, { dispatch, getState }) => {
        try {
          await GestionGeneral.GestionGeneralCasoT.run_eliminar(config);
          dispatch(GestionGeneralAction.fetchPreLoad(`/${config.url.split('/')[0]}`));
          // Dispatch the populateModels action with the result
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(GestionGeneralAction.fetchFailure(error));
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
          state.status = 'succefull'; // Set loading status for the specific category
        },
      }
    ),
    fetchElementoList: create.asyncThunk(
      async (config: ParametroGeneral<PaginacionConsultaParametre>, { dispatch }) => {
        try {
          const result = await GestionGeneral.GestionGeneralCasoT.run_API_General(config);
          // Dispatch the populateModels action with the result
          dispatch(GestionGeneralAction.populateElementoListado(result.data));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(GestionGeneralAction.fetchFailure(error));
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
          state.status = 'succefull'; // Set loading status for the specific category
        },
      }
    ),
  }),
});

export const GestionGeneralAction = GestionGeneralLandingSlice.actions;
export default GestionGeneralLandingSlice.reducer;
