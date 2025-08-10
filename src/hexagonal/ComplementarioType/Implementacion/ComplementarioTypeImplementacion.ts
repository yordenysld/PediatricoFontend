/* eslint-disable class-methods-use-this */
import type { RespuestaAPI } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import ConfiguracionProveedor from "../proveedor/RolProveedor"

import type { ComplementarioType } from "../dominio/ComplementarioTypeInterfaces";
import type { ComplementarioTypeRepositorio } from "../dominio/ComplementarioTypeRepositorio";


export class ComplementarioTypeImplemetacion implements ComplementarioTypeRepositorio{
    list(): Promise<RespuestaAPI<ComplementarioType[]>> {
        if(ConfiguracionProveedor.service)
            return ConfiguracionProveedor.service.list();
        throw new Error("Is not active services");
    }

    adicionar(config: ComplementarioType): Promise<RespuestaAPI<any>> {
        if(ConfiguracionProveedor.service)
            return ConfiguracionProveedor.service.adicionar(config);
        throw new Error("Is not active services");
    }

    eliminar(config: string): Promise<RespuestaAPI<any>> {
        if(ConfiguracionProveedor.service)
            return ConfiguracionProveedor.service.eliminar(config);
        throw new Error("Is not active services");
    }

    modificar(config: ComplementarioType): Promise<RespuestaAPI<any>> {
        if(ConfiguracionProveedor.service)
            return ConfiguracionProveedor.service.modificar(config);
        throw new Error("Is not active services");
    }

    actualizar(config: any): Promise<RespuestaAPI<any>> {
        if(ConfiguracionProveedor.service)
            return ConfiguracionProveedor.service.actualizar(config);
        throw new Error("Is not active services");
    }

    obtener(config: string): Promise<RespuestaAPI<any>> {
        if(ConfiguracionProveedor.service)
            return ConfiguracionProveedor.service.obtener(config);
        throw new Error("Is not active services");
    }
}