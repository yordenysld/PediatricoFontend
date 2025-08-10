
import type { RespuestaAPI, GestionGenerica} from "src/hexagonal/compartir/dominio/compartirInterfaces";

import type { ComplementarioType } from "./ComplementarioTypeInterfaces";


export interface ComplementarioTypeRepositorio extends GestionGenerica{
    list():Promise<RespuestaAPI<ComplementarioType[]>>;
}

