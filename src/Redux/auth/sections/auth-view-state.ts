import type {StatesLoad} from "@type/Generales/types";
import type {User} from "@type/Usuario/interfaces/Usuario";

export type TypeRolesUser = {
  nombre:string;
  descripcion:string;
}

export interface AuthuUserType {
  usuarioCurrect?:User,
  isAutentication:boolean,
  token?:string,
  statusAutentication:StatesLoad,
  message:string;
  roles:TypeRolesUser[],
}

export const defaultState: AuthuUserType = {
  isAutentication:false,
  statusAutentication:"idle",
  message:"",
  roles:[]
};
