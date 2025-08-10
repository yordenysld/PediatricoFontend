import type { Rol } from "src/hexagonal/Rol/dominio/RolInterfaces";

export interface AuthUser{
    id:string;
    username:string;
    name:string;
    roles:Rol
}

export interface Auth {
    user: AuthUser;
    token:string;
}