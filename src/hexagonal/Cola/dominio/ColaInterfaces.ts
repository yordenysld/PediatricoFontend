import type { Usuario } from "src/hexagonal/Usuario/dominio/UsuarioInterfaces";
import type { Consulta } from "src/hexagonal/Consulta/dominio/ConsultaInterfaces";
import type { Paciente } from "src/hexagonal/Paciente/dominio/PacienteInterfaces";


export interface Cola{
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
