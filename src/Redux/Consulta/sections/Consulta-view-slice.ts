import type { PayloadAction } from '@reduxjs/toolkit';
import type { Consulta } from 'src/hexagonal/Consulta/dominio/ConsultaInterfaces';
import type { PaginadoRespuesta } from 'src/hexagonal/compartir/dominio/compartirInterfaces';
import type {
  CrearConsulta,
  PaginacionConsultaParametre,
} from 'src/hexagonal/Consulta/dominio/types';

import { createAppSlice } from '@global-state/create-app-slice';

import consultaGestion from 'src/hexagonal/Consulta/dependencia';

import { defaultState } from './Consulta-view-state';

import type { ConsultaType } from './Consulta-view-state';

const initialState: ConsultaType = defaultState;

export const grabacionLandingSlice = createAppSlice({
  name: 'authsLanding',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: (create) => ({
    populateConsulta: create.reducer((state, action: PayloadAction<Consulta>) => {
      state.consultaActual = { ...action.payload };
    }),
    populateConsultas: create.reducer(
      (state, action: PayloadAction<PaginadoRespuesta<Consulta>>) => {
        state.consultalist = [...action.payload.items];
        state.total = action.payload.total_page;
        state.pagina = action.payload.current_page;
        state.tamanoPorPagina = action.payload.per_page;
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
    fetchConsultaListRefresca: create.asyncThunk(
      async (_, { dispatch, getState }) => {
        try {
          const status = getState() as unknown as ConsultaType;
          const result = await consultaGestion.gestionConsulta.run_consultas({
            page: status.pagina,
            per_page: status.tamanoPorPagina,
          });
          // Dispatch the populateModels action with the result
          dispatch(grabacionLandingAction.populateConsultas(result.data));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(grabacionLandingAction.fetchFailure(error));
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
          state.message = 'Sea  cargado la lista de usuarios correctamente';
        },
      }
    ),
    fetchConsultaList: create.asyncThunk(
      async (config: PaginacionConsultaParametre, { dispatch }) => {
        try {
          const result = await consultaGestion.gestionConsulta.run_consultas(config);
          // Dispatch the populateModels action with the result
          dispatch(grabacionLandingAction.populateConsultas(result.data));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(grabacionLandingAction.fetchFailure(error));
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
          state.message = 'Sea  cargado la lista de usuarios correctamente';
        },
      }
    ),
    fetchConsultaCreate: create.asyncThunk(
      async (config: CrearConsulta, { dispatch }) => {
        try {
          await consultaGestion.gestionConsulta.run_crear(config);
          dispatch(grabacionLandingAction.fetchConsultaListRefresca());
          // Dispatch the populateModels action with the result
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(grabacionLandingAction.fetchFailure(error));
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
          state.message = 'Sea han creado la consulta correctamente';
        },
      }
    ),
    fetchConsultaEliminar: create.asyncThunk(
      async (config: { id: string }, { dispatch }) => {
        try {
          await consultaGestion.gestionConsulta.run_eliminar(config.id);
          dispatch(grabacionLandingAction.fetchConsultaListRefresca());
          // Dispatch the populateModels action with the result
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(grabacionLandingAction.fetchFailure(error));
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
          state.message = 'Sea han eliminado la consulta correctamente';
        },
      }
    ),
    fetchConsultaFinalizar: create.asyncThunk(
      async (config: { id: string }, { dispatch }) => {
        try {
          await consultaGestion.gestionConsulta.run_finalizarConsultas(config.id);
          dispatch(grabacionLandingAction.fetchConsultaListRefresca());
          // Dispatch the populateModels action with the result
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(grabacionLandingAction.fetchFailure(error));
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
          state.message = 'Sea han finalizado la consulta correctamente';
        },
      }
    ),
    fetchConsultaMedicos: create.asyncThunk(
      // eslint-disable-next-line consistent-return
      async (config: { id: string }, { dispatch }) => {
        try {
          return await consultaGestion.gestionConsulta.run_consultasMedicos(config.id);
          // Dispatch the populateModels action with the result
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(grabacionLandingAction.fetchFailure(error));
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
          state.message = 'Sea han cargado correctamente las lista de consulta';
        },
      }
    ),
    fetchConsultaNext: create.asyncThunk(
      // eslint-disable-next-line consistent-return
      async (_, { dispatch }) => {
        try {
          const consulta = await consultaGestion.gestionConsulta.run_proximo();
          dispatch(grabacionLandingAction.populateConsulta(consulta.data));
          // Dispatch the populateModels action with the result
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(grabacionLandingAction.fetchFailure(error));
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
          state.message = 'Sea han cargado la proxima cola correctamente';
        },
      }
    ),
    fetchConsultaReatender: create.asyncThunk(
      async (config: { id: string }, { dispatch }) => {
        try {
          await consultaGestion.gestionConsulta.run_reatender(config.id);
          dispatch(grabacionLandingAction.fetchConsultaListRefresca());
          // Dispatch the populateModels action with the result
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(grabacionLandingAction.fetchFailure(error));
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
          state.message = 'Sea cargado la consulta de reconsulta';
        },
      }
    ),
    fetchConsultaSetStandBy: create.asyncThunk(
      async (config: { id: string }, { dispatch }) => {
        try {
          await consultaGestion.gestionConsulta.run_setStandBy(config.id);
          dispatch(grabacionLandingAction.fetchConsultaListRefresca());
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(grabacionLandingAction.fetchFailure(error));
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
          state.message = 'Sea ha reseteado el estado de la consulta Stand By';
        },
      }
    ),
    fetchConsultaSetWaiting: create.asyncThunk(
      async (config: { id: string }, { dispatch }) => {
        try {
          await consultaGestion.gestionConsulta.run_setWaiting(config.id);
          dispatch(grabacionLandingAction.fetchConsultaListRefresca());
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(grabacionLandingAction.fetchFailure(error));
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
          state.message = 'Sea ha reseteado el estado de la consulta a espera';
        },
      }
    ),
    fetchConsultaUpdate: create.asyncThunk(
      async (config: CrearConsulta, { dispatch }) => {
        try {
          await consultaGestion.gestionConsulta.run_update(config);
          dispatch(grabacionLandingAction.fetchConsultaListRefresca());
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(grabacionLandingAction.fetchFailure(error));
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
          state.message = 'Sea han creado la consulta correctamente';
        },
      }
    ),
    fetchConsultaGet: create.asyncThunk(
      async (config: { id: string }, { dispatch }) => {
        try {
          const consulta = await consultaGestion.gestionConsulta.run_obtener(config.id);
          dispatch(grabacionLandingAction.populateConsulta(consulta.data));
          // Dispatch the populateModels action with the result
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(grabacionLandingAction.fetchFailure(error));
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
          state.message = 'Sea cargado la consulta de reconsulta';
        },
      }
    ),
  }),
});

export const grabacionLandingAction = grabacionLandingSlice.actions;
export default grabacionLandingSlice.reducer;
