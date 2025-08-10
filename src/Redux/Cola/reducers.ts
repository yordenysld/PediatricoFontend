// eslint-disable-next-line import/no-extraneous-dependencies
import { combineReducers } from 'redux';
import colaReducer from '@global-state/Cola/sections/cola-view-slice';

const modelReducer = combineReducers({
  cola: colaReducer,
});

export default modelReducer;
