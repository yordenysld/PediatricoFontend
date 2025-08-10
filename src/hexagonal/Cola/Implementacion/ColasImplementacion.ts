/* eslint-disable class-methods-use-this */


import type { RespuestaAPI } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import proveedor from "../proveedor/ColaProveedor";

import type { Cola } from "../dominio/ColaInterfaces";
import type { ColasRepositorio } from "../dominio/ColaRepositorio";
import type { ColasParametrosSetPrioridad, ColasParametrosListadoFiltradoPorCIoNombrePaciente, ColasRespuestaActivasListadoFiltradoPorCIoNombrePaciente } from "../dominio/type";

export class ColaImplemetacion implements ColasRepositorio{
    
    activas(config: ColasParametrosListadoFiltradoPorCIoNombrePaciente): Promise<RespuestaAPI<ColasRespuestaActivasListadoFiltradoPorCIoNombrePaciente>> {
        if(proveedor.service)
            return proveedor.service.activas(config);
        
        throw new Error("do you to seek to the admin of system");
    }

    descartarCola(id: string): Promise<RespuestaAPI<Cola>> {
        if(proveedor.service)
            return proveedor.service.descartarCola(id);
        
        throw new Error("do you to seek to the admin of system");
    }

    next(): Promise<RespuestaAPI<Cola>> {
        if(proveedor.service)
            return proveedor.service.next();
        
        throw new Error("do you to seek to the admin of system");
    }

    setPrioridad(config: ColasParametrosSetPrioridad): Promise<RespuestaAPI<Cola>> {
        if(proveedor.service)
            return proveedor.service.setPrioridad(config);
        
        throw new Error("do you to seek to the admin of system");
    }

    adicionar(config: Cola): Promise<RespuestaAPI<Cola>> {
        if(proveedor.service)
            return proveedor.service.adicionar(config);
        
        throw new Error("do you to seek to the admin of system");
    }

    eliminar(config: string): Promise<RespuestaAPI<any>> {
        if(proveedor.service)
            return proveedor.service.eliminar(config);
        
        throw new Error("do you to seek to the admin of system");
    }

    modificar(config: any): Promise<RespuestaAPI<any>> {
        if(proveedor.service)
            return proveedor.service.modificar(config);
        
        throw new Error("do you to seek to the admin of system");
    }

    actualizar(config: Cola): Promise<RespuestaAPI<Cola>> {
        if(proveedor.service)
            return proveedor.service.actualizar(config);
        
        throw new Error("do you to seek to the admin of system");
    }

    obtener(config: string): Promise<RespuestaAPI<Cola>> {
        if(proveedor.service)
            return proveedor.service.obtener(config);
        
        throw new Error("do you to seek to the admin of system");
    }

}