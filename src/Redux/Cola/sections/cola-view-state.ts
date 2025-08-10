import type {StatesLoad} from "@type/Generales/types";
import type { Cola } from "src/hexagonal/Cola/dominio/ColaInterfaces";

export interface ColaType {
  colaActual?:Cola,
  colaList:Cola[]
  total:number,
  status:StatesLoad,
  message:string
}

export const defaultState: ColaType = {
  colaActual:undefined,
  colaList:[],
  total:0,
  status:"idle",
  message:""
};
