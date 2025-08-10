import type { EnfermedadType } from "src/hexagonal/EnfermedadType/dominio/EnfermedadTypeInterfaces";

export interface Enfermedad {
  descripcion: string
  enfermedad_type: EnfermedadType
  enfermedad_type_id: string
  id?: string
  nombre: string
  sintomas: string
}