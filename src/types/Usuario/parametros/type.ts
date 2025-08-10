
export type ParameterIdUsuario = {
    term:string;
}

export type ParameterUsuarioCambiarContrasena = {
    term:string;
    password:string;
}

export type ParameterUsuarioListadoRespuesta =  {
    id?:string;
    username:string;
    email?:string;
    password:string;
    active:boolean;
    nombre:string;
    createdAt:string;
    updatedAt:string;
    roles:  {
        "nombre": string,
        "descripcion": string
    }[];
    status:string;
    avatar?:string;
}

export type ParameterDataUsuario = {
    id?:string;

    username: string;

    email?: string;

    password: string;

    active?: boolean;

    roles: string[];

    nombre: string;

    file:string | File | null;
}