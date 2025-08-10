// eslint-disable-next-line import/no-extraneous-dependencies
import { combineReducers } from 'redux';
import consultaReducer from '@global-state/Consulta/sections/Consulta-view-slice';

const modelReducer = combineReducers({
  consulta: consultaReducer,
});

export default modelReducer;
