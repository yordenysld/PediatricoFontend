// eslint-disable-next-line import/no-extraneous-dependencies
import { combineReducers } from 'redux';
import gestionGeneralReducer from '@global-state/GestionGeneral/sections/GestionGeneral-view-slice';

const modelReducer = combineReducers({
  gestion: gestionGeneralReducer,
});

export default modelReducer;
