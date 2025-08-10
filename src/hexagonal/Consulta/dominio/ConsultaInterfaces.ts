import type { Rol } from 'src/hexagonal/Rol/dominio/RolInterfaces';
import type { Usuario } from 'src/hexagonal/Usuario/dominio/UsuarioInterfaces';
import type { Paciente } from 'src/hexagonal/Paciente/dominio/PacienteInterfaces';
import type { Diagnostico } from 'src/hexagonal/Diagnostico/dominio/DiagnosticoInterfaces';
import type { Especialidad } from 'src/hexagonal/Especialidad/dominio/EspecialidadInterfaces';
import type { Complementario } from 'src/hexagonal/Complementario/dominio/ComplementarioInterfaces';

export interface Consulta {
  cola: string;
  cola_id: string;
  complementarios: Array<Complementario>;
  consultas_estados: Array<ConsultaEstados>;
  created_at: string;
  diagnosticos: Array<Diagnostico>;
  id?: string;
  medico: Usuario;
  medico_id: string;
  motivo: string;
  paciente: Paciente;
  paciente_id: string;
  peso: number;
  prioridad: number;
  status: string;
  talla: number;
  temperatura: number;
}

export interface ConsultaEstados {
  consulta: string;
  consulta_id: string;
  created_at: string;
  id: string;
  medico: {
    id: string;
    medico: {
      codigo_profesional: string;
      especialidades: Array<Especialidad>;
      user_id: string;
    };
    name: string;
    roles: Array<Rol>;
    username: string;
  };
  status: string;
  user_id: string;
}
