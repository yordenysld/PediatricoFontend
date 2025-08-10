import type { Usuario } from "src/hexagonal/Usuario/dominio/UsuarioInterfaces";
import type { Consulta } from "src/hexagonal/Consulta/dominio/ConsultaInterfaces";
import type { Paciente } from "src/hexagonal/Paciente/dominio/PacienteInterfaces";

import type { Cola } from "./ColaInterfaces";

export type ColaParametrosCrear = {
    paciente_id: string,
    prioridad: number
}

export type ColasParametrosListadoFiltradoPorCIoNombrePaciente = {
    q:string;
    page:number;
    per_page:number;
    prioridad_min:number;
    prioridad_max:number;
    width_associations:boolean;
}
export type ColaRespuestaLista = {
  data: {
    current_page:number,
    items: [
      
    ],
    "per_page": 0,
    "total_items": 0,
    "total_page": 0
  },
  "error": {},
  "status": "string"
}

type ColaRespuestaItemFiltradoPorCIoNombrePaciente = {
  activa: boolean,
  clasificador: Usuario,
  clasificador_id: string,
  consulta: Consulta,
  created_at: string,
  id: string,
  paciente:Paciente,
  paciente_id: string,
  prioridad: number
}

export type ColasRespuestaActivasListadoFiltradoPorCIoNombrePaciente = {
  current_page: number,
  items: Array<ColaRespuestaItemFiltradoPorCIoNombrePaciente>,
  per_page: number,
  total_items: number,
  total_page: number
}

export type ColasRespuestaListado = {
    current_page: number,
    items: Array<Cola>,
    per_page: number,
    total_items: number,
    total_page: number
}

export type ColasParametrosSetPrioridad = {
  id:string;
  prioridad:number;
}