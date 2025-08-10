
import type { RespuestaAPI, GestionGenerica} from "src/hexagonal/compartir/dominio/compartirInterfaces";

import type { Cola } from "./ColaInterfaces";
import type { ColasParametrosSetPrioridad, ColasParametrosListadoFiltradoPorCIoNombrePaciente, ColasRespuestaActivasListadoFiltradoPorCIoNombrePaciente } from "./type";


export interface ColasRepositorio extends GestionGenerica{
    activas(config:ColasParametrosListadoFiltradoPorCIoNombrePaciente):Promise<RespuestaAPI<ColasRespuestaActivasListadoFiltradoPorCIoNombrePaciente>>;
    descartarCola(id:string):Promise<RespuestaAPI<Cola>>;
    next():Promise<RespuestaAPI<Cola>>;
    setPrioridad(config:ColasParametrosSetPrioridad):Promise<RespuestaAPI<Cola>>
}

