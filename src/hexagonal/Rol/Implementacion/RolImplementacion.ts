import type { RespuestaAPI } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import ConfiguracionProveedor from "../proveedor/RolProveedor"

import type { Rol } from "../dominio/RolInterfaces";
import type { RolRepositorio } from "../dominio/RolRepositorio";

export class RolImplemetacion implements RolRepositorio{
    // eslint-disable-next-line class-methods-use-this
    lista(): Promise<RespuestaAPI<Rol>> {
        if(ConfiguracionProveedor.service)
            return ConfiguracionProveedor.service.lista()
        throw new Error("Method not implemented.");
    }
}