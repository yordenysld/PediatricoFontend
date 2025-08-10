// eslint-disable-next-line import/no-extraneous-dependencies
import { combineReducers } from 'redux';
import authsReducer from '@global-state/auth/sections/auth-view-slice';

const modelReducer = combineReducers({
  auths: authsReducer,
});

export default modelReducer;
