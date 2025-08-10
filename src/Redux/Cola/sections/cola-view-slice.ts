import type { PayloadAction } from '@reduxjs/toolkit';
import type { Cola } from 'src/hexagonal/Cola/dominio/ColaInterfaces';
import type {
  ColaParametrosCrear,
  ColasParametrosSetPrioridad,
  ColasParametrosListadoFiltradoPorCIoNombrePaciente,
  ColasRespuestaActivasListadoFiltradoPorCIoNombrePaciente,
} from 'src/hexagonal/Cola/dominio/type';

import { createAppSlice } from '@global-state/create-app-slice';

import colaGestion from 'src/hexagonal/Cola/dependencia';

import { defaultState } from './cola-view-state';

import type { ColaType } from './cola-view-state';
import type { RespuestaAPI } from '../../../hexagonal/compartir/dominio/compartirInterfaces';

export const carteleraUseCases = {
  colaGestion,
};

const initialState: ColaType = defaultState;

export const colaLandingSlice = createAppSlice({
  name: 'colaLanding',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: (create) => ({
    colaCurrentUpdate: create.reducer((state, action: PayloadAction<Cola | undefined>) => {
      const config = action.payload;
      if (config)
        state.colaActual = {
          ...config,
        };
      else state.colaActual = undefined;
      // state.message = "Operación exitosa";
      // state.status = "succefull"
    }),
    fetchMessageSuccefull: create.reducer((state, action: PayloadAction<string>) => {
      state.status = 'error';
      state.message = action.payload;
    }),
    fetchFailure: create.reducer((state, action: PayloadAction<string>) => {
      state.status = 'error';
      state.message = action.payload;
    }),
    populateCleanMessagesAndStatus: create.reducer((state) => {
      state.status = 'idle';
      state.message = '';
    }),
    fetchGet: create.asyncThunk(
      async (config: string, { dispatch }) => {
        const result: Cola = (
          await carteleraUseCases.colaGestion.colaCasoGestion.run_obtener(config)
        ).data;
        dispatch(colaLandingAction.colaCurrentUpdate(result));
        return result;
      },
      {
        pending: (state, _) => {
          state.status = 'load'; // Set loading status for the specific category
        },
        rejected: (state, action) => {
          state.status = 'error'; // Set loading status for the specific category
          state.message = action.error.message || 'Ha fallado la operación';
        },
        fulfilled: (state, _) => {
          state.status = 'succefull'; // set succefull
          state.message = 'Operación Exitosa';
        },
      }
    ),
    populateColaList: create.reducer(
      (state, action: PayloadAction<ColasRespuestaActivasListadoFiltradoPorCIoNombrePaciente>) => {
        state.colaList = [...action.payload.items];
        state.total = action.payload.total_items;
        state.status = 'succefull';
        state.message = 'Operacion exitosa';
      }
    ),
    fetchColaList: create.asyncThunk(
      async (config: ColasParametrosListadoFiltradoPorCIoNombrePaciente, { dispatch }) => {
        try {
          const result = await carteleraUseCases.colaGestion.colaCasoGestion.run_activas(config);
          // Dispatch the populateModels action with the result
          dispatch(colaLandingAction.populateColaList(result.data));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(colaLandingAction.fetchFailure(error));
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
      }
    ),
    populateColaEliminar: create.reducer((state, action: PayloadAction<{ id: string }>) => {
      state.colaList = state.colaList.filter(
        (carteleraItem) => carteleraItem.id !== action.payload.id
      );
      state.total -= 1;
      state.status = 'succefull';
      state.message = 'Operacion exitosa';
    }),
    fetchColaEliminar: create.asyncThunk(
      async (config: { id: string }, { dispatch }) => {
        try {
          await carteleraUseCases.colaGestion.colaCasoGestion.run_delete(config.id);
          // Dispatch the populateModels action with the result
          dispatch(colaLandingAction.populateColaEliminar(config));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(colaLandingAction.fetchFailure(error));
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
      }
    ),
    populateColaAdd: create.reducer((state, action: PayloadAction<Cola>) => {
      state.total += 1;
      state.status = 'succefull';
      state.message = 'Operacion exitosa';
    }),
    fetchColaEdictOrAdd: create.asyncThunk(
      async (config: ColaParametrosCrear, { dispatch }) => {
        try {
          dispatch(
            colaLandingAction.populateColaAdd(
              (
                (await carteleraUseCases.colaGestion.colaCasoGestion.run_create(
                  config
                )) as RespuestaAPI<Cola>
              ).data
            )
          );
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(colaLandingAction.fetchFailure(error));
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
      }
    ),
    populateColaDescartar: create.reducer((state, action: PayloadAction<Cola>) => {
      state.colaList = state.colaList.map((colaitms) => {
        if (colaitms.id === action.payload.id) return action.payload;
        return colaitms;
      });
      state.status = 'succefull';
      state.message = 'Operacion exitosa';
    }),
    fetchColaDescartar: create.asyncThunk(
      async (config: { id: string }, { dispatch }) => {
        try {
          dispatch(
            colaLandingAction.populateColaDescartar(
              (
                (await carteleraUseCases.colaGestion.colaCasoGestion.run_descartarCola(
                  config.id
                )) as RespuestaAPI<Cola>
              ).data
            )
          );
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(colaLandingAction.fetchFailure(error));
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
      }
    ),
    populateSetPrioridad: create.reducer((state, action: PayloadAction<Cola>) => {
      state.colaList = state.colaList.map((colaitms) => {
        if (colaitms.id === action.payload.id) return action.payload;
        return colaitms;
      });
      state.status = 'succefull';
      state.message = 'Operacion exitosa';
    }),
    fetchColaSetPrioridad: create.asyncThunk(
      async (config: ColasParametrosSetPrioridad, { dispatch }) => {
        try {
          dispatch(
            colaLandingAction.populateSetPrioridad(
              (
                (await carteleraUseCases.colaGestion.colaCasoGestion.run_setPrioridad(
                  config
                )) as RespuestaAPI<Cola>
              ).data
            )
          );
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(colaLandingAction.fetchFailure(error));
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
      }
    ),
    populateNextCola: create.reducer((state, action: PayloadAction<Cola>) => {
      state.colaActual = { ...action.payload };
      state.status = 'succefull';
      state.message = 'Operacion exitosa';
    }),
    fetchColaNextCola: create.asyncThunk(
      async (_, { dispatch }) => {
        try {
          dispatch(
            colaLandingAction.populateNextCola(
              (
                (await carteleraUseCases.colaGestion.colaCasoGestion.run_next()) as RespuestaAPI<Cola>
              ).data
            )
          );
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(colaLandingAction.fetchFailure(error));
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
      }
    ),
  }),
});

export const colaLandingAction = colaLandingSlice.actions;
export default colaLandingSlice.reducer;
