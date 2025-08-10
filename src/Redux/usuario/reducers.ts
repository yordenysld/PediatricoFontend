// eslint-disable-next-line import/no-extraneous-dependencies
import { combineReducers } from 'redux';
import usuarioReducer from '@global-state/usuario/sections/usuario-view-slice';

const modelReducer = combineReducers({
  usuario: usuarioReducer,
});

export default modelReducer;
