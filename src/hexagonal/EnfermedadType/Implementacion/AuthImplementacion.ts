import type { RespuestaAPI } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import ConfigProveedor from "../proveedor/proveedor";

import type { AuthUser } from "../dominio/EnfermedadTypeInterfaces";
import type { AuthParametroLogin } from "../dominio/types";
import type { AuthRepositories } from "../dominio/EnfermedadTypeRepositorio";

export class AuthImplementacion implements AuthRepositories {
    
    // eslint-disable-next-line class-methods-use-this
    login(config: AuthParametroLogin): Promise<RespuestaAPI<AuthUser>> {
        if(ConfigProveedor.service)
            ConfigProveedor.service.login(config);
        throw new Error("Proveedor no existe");
    }
}