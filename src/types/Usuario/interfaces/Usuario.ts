export type Rol = string

export interface User {
    id?:string;
    username:string;
    email?:string;
    password:string;
    active:boolean;
    nombre:string;
    createdAt:string;
    updatedAt:string;
    role:string;
    status:string;
    avatar?:string;
}

export interface Roles{
    nombre:Rol;
    descripcion:string;
    usuarios:User[];
}