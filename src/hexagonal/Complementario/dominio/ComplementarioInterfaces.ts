import type { ComplementarioType } from "src/hexagonal/ComplementarioType/dominio/ComplementarioTypeInterfaces";


export interface Complementario{
  complementario_type: ComplementarioType,
  complementario_type_id: string,
  consulta_id: string,
  id?: string,
  resultado: string
}
