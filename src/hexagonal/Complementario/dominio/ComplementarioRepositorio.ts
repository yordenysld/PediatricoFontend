
import type { RespuestaAPI, GestionGenerica} from "src/hexagonal/compartir/dominio/compartirInterfaces";

import type { Complementario } from "./ComplementarioInterfaces";

export interface ComplementarioRepositorio extends GestionGenerica{
    listaComplementarioDadaConsulta(idConsulta:string):Promise<RespuestaAPI<Array<Complementario>>>;
}

