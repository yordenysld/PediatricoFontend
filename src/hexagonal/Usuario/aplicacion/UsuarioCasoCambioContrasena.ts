import type { UsuarioRepositorio } from "../dominio/UsuarioRepositorio";
import type { UsuarioParamtrosCambioContrasena } from "../dominio/type";

export class UsuarioCasoCambioContrasena{
    
    constructor(private repositorio:UsuarioRepositorio){}

    run(config:UsuarioParamtrosCambioContrasena){
        return this.repositorio.cambiarContrasena(config);
    }
}