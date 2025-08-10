import type { RootState } from '@global-state/store';

import { useAppSelector } from '@global-state/hooks';

/**
 * The following code could be used if the view knows how to manage the model structure.
 */
/* export function useModelsViewSelector() {
  return useAppSelector((state: RootState) => state.model.modelLandingView || defaultState);
} */

/**
 * The following code, which is a transformer selector, transforms the data structure of the models
 * into IModelManager which is the contract that understands the view that uses the data from the
 * models for rendering.
 */

export function useSelectedGrabacionSelector() {
  return useAppSelector((state: RootState) => state.grabacion.grabacion);
}
