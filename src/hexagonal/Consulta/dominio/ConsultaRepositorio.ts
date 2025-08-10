import type { RespuestaAPI, GestionGenerica, PaginadoRespuesta } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import type { Consulta } from "./ConsultaInterfaces";
import type { PaginacionConsultaParametre } from "./types";

export interface ConsoltaRepositories extends GestionGenerica {
    consultas(config:PaginacionConsultaParametre):Promise<RespuestaAPI<PaginadoRespuesta<Consulta>>>;
    finalizarConsultas(id:string):Promise<RespuestaAPI<Consulta>>;
    consultasMedicos(idMedico:string):Promise<RespuestaAPI<Consulta[]>>;
    proximo():Promise<RespuestaAPI<Consulta>>;
    reatender(idConsulta:string):Promise<RespuestaAPI<Consulta>>;
    setStandBy(idConsulta:string):Promise<RespuestaAPI<Consulta>>;
    setWaiting(idConsulta:string):Promise<RespuestaAPI<Consulta>>;
}