
import type { RespuestaAPI, GestionGenerica} from "src/hexagonal/compartir/dominio/compartirInterfaces";

import type { UsuarioRespuestaListado, UsuarioParamtrosCambioContrasena, UsuarioParametrosListadoFiltradoUsuarioOrUsername } from "./type";

export interface UsuarioRepositorio extends GestionGenerica{
    lista(config:UsuarioParametrosListadoFiltradoUsuarioOrUsername):Promise<RespuestaAPI<UsuarioRespuestaListado>>;
    cambiarContrasena(config:UsuarioParamtrosCambioContrasena):Promise<RespuestaAPI<{}>>;
}

