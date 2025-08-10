import type { PayloadAction } from '@reduxjs/toolkit';
import type {User} from "@type/Usuario/interfaces/Usuario";

import { apiClient } from '@lib/api-client';
import { createAppSlice } from '@global-state/create-app-slice';

import { Modelo_Auth } from 'src/modelos/auth/AuthModelo';

import { defaultState } from './auth-view-state';

import type { AuthsUser } from './auth-view-action-types';
import type { AuthuUserType, TypeRolesUser} from './auth-view-state';

export const authUseCases = {
  authModel: new Modelo_Auth(apiClient),
};

const initialState:AuthuUserType  = defaultState;

export const authsLandingSlice = createAppSlice({
  name: 'authsLanding',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: (create) => ({
    authsCurrentUpdate: create.reducer((state, action: PayloadAction<AuthsUser&{id:string}>) => {
      const config = action.payload;
      state.usuarioCurrect= {
        active:true,
        nombre:config.username,
        password:config.password,
        id:config.id
      } as User; 
      state.isAutentication = true;
      state.message = "Operación exitosa";
      state.statusAutentication = "succefull"
    }),
    fetchAuthsFailure:create.reducer((state, action: PayloadAction<string>) => {
      state.statusAutentication = "error";
      state.message = action.payload;
    }),
    populateAuthsCleanMessagesAndStatus:create.reducer((state) => {
      state.statusAutentication = "idle";
      state.message = "";
    }),
    fetchLogin: create.asyncThunk(
      async (
        config:AuthsUser,
        { dispatch }
      ) => {
        try {
          const result = await authUseCases.authModel.autentication(config);
          // Dispatch the populateModels action with the result
          dispatch(authsLandingAction.authsCurrentUpdate(result));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(authsLandingAction.fetchAuthsFailure(error));
        }

        // The value we return becomes the `fulfilled` action payload
        // return result;
      },
      {
        pending: (state, action) => {
          state.statusAutentication= 'load'; // Set loading status for the specific category
        },
        rejected:(state, action) => {
          state.statusAutentication= 'error'; // Set loading status for the specific category
        },
      }
    ),
    populateUserRolesList:create.reducer((state,action: PayloadAction<TypeRolesUser[]>) => {
      state.roles = [...action.payload];
      state.statusAutentication = "succefull";
      state.message = "Lista de roles cargada correctamente";
    }),
    fetchUserRolesList: create.asyncThunk(
      async (
       _,
        { dispatch }
      ) => {
        try {
          const result = await authUseCases.authModel.get_roles();
          // Dispatch the populateModels action with the result
          dispatch(authsLandingAction.populateUserRolesList(result));
        } catch (e) {
          const error = e instanceof Error ? e.message : 'An unknown error occurred';
          dispatch(authsLandingAction.fetchAuthsFailure(error));
        }

        // The value we return becomes the `fulfilled` action payload
        // return result;
      },
      {
        pending: (state, action) => {
          state.statusAutentication= 'load'; // Set loading status for the specific category
        },
        rejected:(state, action) => {
          state.statusAutentication= 'error'; // Set loading status for the specific category
        },
      }
    ),
  }),
});

export const authsLandingAction = authsLandingSlice.actions;
export default authsLandingSlice.reducer;
