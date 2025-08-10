import type { ColasRepositorio } from "../dominio/ColaRepositorio";
import type { ColaParametrosCrear, ColasParametrosSetPrioridad, ColasParametrosListadoFiltradoPorCIoNombrePaciente } from "../dominio/type";

export class ColaCasoGestion{
    
    constructor(private repositorio:ColasRepositorio){}

    run_activas(config:ColasParametrosListadoFiltradoPorCIoNombrePaciente){
        return this.repositorio.activas(config);
    }
    
    run_create(config:ColaParametrosCrear){
        return this.repositorio.adicionar(config);
    }

    run_delete(config:string){
        return this.repositorio.eliminar(config);
    }

    run_obtener(config:string){
        return this.repositorio.obtener(config);
    }

    run_descartarCola(id:string){
        return this.repositorio.descartarCola(id);
    }

    run_next(){
        return this.repositorio.next();
    }

    run_setPrioridad(config: ColasParametrosSetPrioridad){
        return this.repositorio.setPrioridad(config);
    }

}