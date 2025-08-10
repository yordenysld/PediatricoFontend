// This file serves as a central hub for re-exporting pre-typed Redux hooks.
// Use these hooks throughout your app instead of plain `useDispatch` and `useSelector`
// to ensure consistent usage of typed hooks and maintain type safety.

import { useDispatch, useSelector } from 'react-redux';

import type { RootState, AppDispatch } from './store';

// Use this hook throughout your app instead of plain `useDispatch`
// It provides type safety when dispatching actions
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

// Use this hook throughout your app instead of plain `useSelector`
// It ensures type inference when selecting from the Redux store
export const useAppSelector = useSelector.withTypes<RootState>();
