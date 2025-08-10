import type { Complementario } from "../dominio/ComplementarioInterfaces";
import type { ComplementarioRepositorio } from "../dominio/ComplementarioRepositorio";

export class ComplementarioCasoGestion{
    
    constructor(private repositorio:ComplementarioRepositorio){}

    run_listaPorConsulta(idConsulta:string){
        return this.repositorio.listaComplementarioDadaConsulta(idConsulta);
    }

    run_crearComplementario(config:Complementario){
        return this.repositorio.adicionar(config);
    }

    run_eliminar(id:string){
        return this.repositorio.eliminar(id);
    }

    run_actualizar(config:Complementario){
        return this.repositorio.modificar(config)
    }

    run_obtenerComplemento(id:string){
        return this.repositorio.obtener(id);
    }
}