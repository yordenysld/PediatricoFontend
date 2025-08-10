import type { User } from '@type/Usuario/interfaces/Usuario';

import { useMemo, useState, useEffect, useCallback } from 'react';

import { useSetState } from 'src/hooks/use-set-state';

import { AuthContext } from '../auth-context';

import type { AuthState } from '../../types';

// ----------------------------------------------------------------------

/**
 * NOTE:
 * We only build demo at basic level.
 * Customer will need to do some extra handling yourself if you want to extend the logic and other features...
 */

type Props = {
  children: React.ReactNode;
};

export function AuthProvider({ children }: Props) {
  const { state, setState } = useSetState<AuthState>({
    user: undefined,
    loading: true,
  });
  
  const [status,SetStatus] = useState<"authenticated"|"unauthenticated"|"loading">("loading");
  const checkUserSession = useCallback(({ user, loading }:{user?:User,loading:boolean}) => {
    setState({ user, loading });
  }, [setState]);

  useEffect(() => {
    checkUserSession({user:undefined,loading:false});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ----------------------------------------------------------------------

  useEffect(()=>{
    SetStatus(state.loading ? 'loading' : state.user ? 'authenticated' : 'unauthenticated');
  },[state]);
 
  const memoizedValue = useMemo(
    () => ({
      user: state.user
        ? {
            ...state.user,
            role: state.user?.role ?? 'admin',
          }
        : undefined,
      checkUserSession,
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
    }),
    [checkUserSession, state.user, status]
  );

  // useEffect(()=>{
  //   console.log(memoizedValue);
  // },[memoizedValue,status]);

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}
