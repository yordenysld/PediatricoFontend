import type { RespuestaAPI } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import type { AuthUser } from "../dominio/EnfermedadTypeInterfaces";
import type { AuthParametroLogin } from "../dominio/types";
import type { AuthRepositories } from "../dominio/EnfermedadTypeRepositorio";

export class AuthCasoLogin{
    constructor(private repositories:AuthRepositories){}

    async run(config:AuthParametroLogin):Promise<RespuestaAPI<AuthUser>>{
        return this.repositories.login(config);
    }
}