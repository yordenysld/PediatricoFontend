import type { RolRepositorio } from "../dominio/RolRepositorio";

export class RolCasoLista{
    
    constructor(private repositorio:RolRepositorio){}

    run(){
        return this.repositorio.lista();
    }
}