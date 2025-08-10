import type { RespuestaAPI, RepositorioBase } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import type { AuthParametroLogin } from "./types";
import type { AuthUser } from "./EnfermedadTypeInterfaces";

export interface AuthRepositories extends RepositorioBase {
    login(config:AuthParametroLogin):Promise<RespuestaAPI<AuthUser>>;
}