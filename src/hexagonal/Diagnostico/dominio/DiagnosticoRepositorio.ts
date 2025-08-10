import type { RespuestaAPI, RepositorioBase } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import type { AuthUser } from "./DiagnosticoInterfaces";
import type { AuthParametroLogin } from "./types";

export interface AuthRepositories extends RepositorioBase {
    login(config:AuthParametroLogin):Promise<RespuestaAPI<AuthUser>>;
}