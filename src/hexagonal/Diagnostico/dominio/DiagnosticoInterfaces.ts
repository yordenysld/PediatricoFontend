import type { Enfermedad } from "src/hexagonal/Enfermedad/dominio/EnfermedadInterfaces";
import type { Tratamiento } from "src/hexagonal/Tratamiento/dominio/TratamientoInterfaces";

export interface Diagnostico {
  conducta: boolean
  consulta_id: string
  created_at: string,
  enfermedades: Array<Enfermedad>,
  id?: string,
  observaciones: string
  tratamientos: Array<Tratamiento>
}