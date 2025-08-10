import type { ComplementarioType } from "../dominio/ComplementarioTypeInterfaces";
import type { ComplementarioTypeRepositorio } from "../dominio/ComplementarioTypeRepositorio";

export class ComplementariosTypeCasoGestion{
    
    constructor(private repositorio:ComplementarioTypeRepositorio){}

    run_create(config:ComplementarioType){
        if(!config.id)
        return this.repositorio.adicionar(config);
        return this.repositorio.actualizar(config);
    }

    run_delete(config:string){
        return this.repositorio.eliminar(config);
    }

    run_list(){
        return this.repositorio.list();
    }
}