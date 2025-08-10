
import type { RespuestaAPI, RepositorioBase } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import type { Rol } from "./RolInterfaces";

export interface RolRepositorio extends RepositorioBase{
    lista():Promise<RespuestaAPI<Rol>>
}

