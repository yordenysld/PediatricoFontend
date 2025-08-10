import type { RespuestaAPI, PaginadoRespuesta } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import type { Consulta } from "../dominio/ConsultaInterfaces";
import type { ConsoltaRepositories } from "../dominio/ConsultaRepositorio";
import type { CrearConsulta, PaginacionConsultaParametre } from "../dominio/types";

export class ConsultaCasoLogin{
    constructor(private repositories:ConsoltaRepositories){}

    async run_consultas(config:PaginacionConsultaParametre):Promise<RespuestaAPI<PaginadoRespuesta<Consulta>>>{
        return this.repositories.consultas(config);
    }

    async run_consultasMedicos(idMedico: string):Promise<RespuestaAPI<Consulta[]>>{
        return this.repositories.consultasMedicos(idMedico);
    }

    async run_finalizarConsultas(idConsulta: string):Promise<RespuestaAPI<Consulta>>{
        return this.repositories.finalizarConsultas(idConsulta);
    }

    async run_proximo():Promise<RespuestaAPI<Consulta>>{
        return this.repositories.proximo();
    }

    async run_reatender(idConsulta: string):Promise<RespuestaAPI<Consulta>>{
        return this.repositories.reatender(idConsulta);
    }

    async run_setStandBy(idConsulta: string):Promise<RespuestaAPI<Consulta>>{
        return this.repositories.setStandBy(idConsulta);
    }

    async run_setWaiting(idConsulta: string):Promise<RespuestaAPI<Consulta>>{
        return this.repositories.setWaiting(idConsulta);
    }
    
    async run_update(update:CrearConsulta):Promise<RespuestaAPI<Consulta>>{
        return this.repositories.actualizar(update);
    }

    async run_crear(update:CrearConsulta):Promise<RespuestaAPI<Consulta>>{
        return this.repositories.adicionar(update);
    }

    async run_eliminar(idConsulta:string):Promise<RespuestaAPI<Consulta>>{
        return this.repositories.eliminar(idConsulta);
    }

    async run_obtener(idConsulta:string):Promise<RespuestaAPI<Consulta>>{
        return this.repositories.obtener(idConsulta);
    }
}