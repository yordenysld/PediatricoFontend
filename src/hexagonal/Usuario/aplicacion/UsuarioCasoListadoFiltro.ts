import type { UsuarioRepositorio } from "../dominio/UsuarioRepositorio";
import type { UsuarioParametrosListadoFiltradoUsuarioOrUsername } from "../dominio/type";

export class UsuarioCasoListadoFiltro{
    
    constructor(private repositorio:UsuarioRepositorio){}

    run(config:UsuarioParametrosListadoFiltradoUsuarioOrUsername){
        return this.repositorio.lista(config);
    }
}