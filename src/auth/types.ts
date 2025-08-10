import type { User } from "@type/Usuario/interfaces/Usuario";

export type UserType = Record<string, any> | null;

export type AuthState = {
  user?: User;
  loading: boolean;
};

export type AuthContextValue = {
  user?: User;
  loading: boolean;
  authenticated: boolean;
  unauthenticated: boolean;
  checkUserSession?: ({user,loading}:{user?:User,loading:boolean}) => void;
  setState?:(status:AuthState) => void;
};
