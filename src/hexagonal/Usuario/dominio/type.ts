import type { Usuario } from "./UsuarioInterfaces";

export type UsuarioEspecialidad = {
    id?:string;
    nombre: string;
}

export type UsuarioParametrosCrear = {
    medico: {
    codigo_profesional: string,
    especialidades: Array<string>
  },
  name: string,
  password: string,
  roles: Array<string>,
  username: string
}

export type UsuarioParametrosListadoFiltradoUsuarioOrUsername = {
    q:string;
    page:number;
    per_page:number;
}

export type UsuarioParamtrosCambioContrasena = {
    id:string
    new_password:string;
    old_password:string;
}

export type UsuarioParametrosActualizar = {
    id:string;
} & UsuarioParametrosCrear

export type UsuarioRespuestaListado = {
    current_page: number,
    items: Array<Usuario>,
    per_page: number,
    total_items: number,
    total_page: number
}