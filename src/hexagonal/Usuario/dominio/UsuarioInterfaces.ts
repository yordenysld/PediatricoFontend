import type { Rol } from "src/hexagonal/Rol/dominio/RolInterfaces"

import type { UsuarioEspecialidad } from "./type"

export interface Usuario{
    id?:string,
    medico: {
        codigo_profesional: string,
        especialidades: Array<UsuarioEspecialidad>,
        user_id?:string
      },
      name: string,
      password: string,
      roles: Array<Rol>,
      username: string
}
