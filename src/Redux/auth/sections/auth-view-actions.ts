import type { AppDispatch } from '@global-state/store';

import { authsLandingAction } from './auth-view-slice';

import type { AuthsUser } from './auth-view-action-types';

export function ActionAuthslogin(config:AuthsUser) {
  return (dispatch: AppDispatch) => {
    dispatch(authsLandingAction.fetchLogin(config));
  };
}

export function ActionRolesList() {
  return (dispatch: AppDispatch) => {
    dispatch(authsLandingAction.fetchUserRolesList());
  };
}

export function ActionAuthsCleanMessagesAndStatus() {
  return (dispatch: AppDispatch) => {
    dispatch(authsLandingAction.populateAuthsCleanMessagesAndStatus());
  };
}