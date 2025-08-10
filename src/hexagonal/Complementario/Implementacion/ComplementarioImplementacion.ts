/* eslint-disable class-methods-use-this */
import type { RespuestaAPI } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import proveedor from "../proveedor/ComplementarioProveedor"

import type { Complementario } from "../dominio/ComplementarioInterfaces";
import type { ComplementarioRepositorio } from "../dominio/ComplementarioRepositorio";


export class ComplementarioImplemetacion implements ComplementarioRepositorio{
    
    listaComplementarioDadaConsulta(idConsulta: string): Promise<RespuestaAPI<Array<Complementario>>> {
        if(proveedor.service)
            return proveedor.service.listaComplementarioDadaConsulta(idConsulta)
        
        throw new Error("proveedor no existe");
    }

    adicionar(config: Complementario): Promise<RespuestaAPI<Complementario>> {
        if(proveedor.service)
            return proveedor.service.adicionar(config)
        throw new Error("proveedor no existe");
    }

    eliminar(config: string): Promise<RespuestaAPI<any>> {
        if(proveedor.service)
            return proveedor.service.eliminar(config)
        throw new Error("proveedor no existe");
    }

    modificar(config: any): Promise<RespuestaAPI<any>> {
        if(proveedor.service)
            return proveedor.service.modificar(config)
        throw new Error("proveedor no existe");
    }

    actualizar(config: any): Promise<RespuestaAPI<any>> {
        if(proveedor.service)
            return proveedor.service.actualizar(config)
        throw new Error("proveedor no existe");
    }

    obtener(config: string): Promise<RespuestaAPI<any>> {
        if(proveedor.service)
            return proveedor.service.obtener(config)
        throw new Error("proveedor no existe");
    }
    
}