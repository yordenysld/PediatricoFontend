import type { Action, ThunkAction } from '@reduxjs/toolkit';

import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';

import { rootReducer } from './reducers';

// Infer the `RootState` type from the root reducer
// This type represents the entire state tree of the Redux store
export type RootState = ReturnType<typeof rootReducer>;

// The store setup is wrapped in `setupStore` to allow reuse
// when setting up tests that need the same store config
export const setupStore = (preloadedState?: Partial<RootState>) => {
  // Configure the Redux store with middleware and reducers
  const store = configureStore({
    reducer: rootReducer,
    // Customize the middleware to disable the serializable check
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
    preloadedState,
  });
  // configure listeners using the provided defaults
  // optional, but required for `refetchOnFocus`/`refetchOnReconnect` behaviors
  setupListeners(store.dispatch);
  return store;
};

export const store = setupStore();

// Infer the type of `store`
export type AppStore = typeof store;
// Infer the `AppDispatch` type from the store itself
export type AppDispatch = AppStore['dispatch'];
export type AppThunk<ThunkReturnType = void> = ThunkAction<
  ThunkReturnType,
  RootState,
  unknown,
  Action
>;
