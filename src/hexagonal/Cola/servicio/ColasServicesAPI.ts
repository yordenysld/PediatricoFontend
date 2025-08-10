import type { RespuestaAPI } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import { apiClient } from "@lib/api-client";

import type { Cola } from "../dominio/ColaInterfaces";
import type { ColasRepositorio } from "../dominio/ColaRepositorio";
import type { ColasParametrosSetPrioridad, ColasParametrosListadoFiltradoPorCIoNombrePaciente, ColasRespuestaActivasListadoFiltradoPorCIoNombrePaciente } from "../dominio/type";

export class ColasServicesApi implements ColasRepositorio{
    path:string = "colas"

    activas(config: ColasParametrosListadoFiltradoPorCIoNombrePaciente): Promise<RespuestaAPI<ColasRespuestaActivasListadoFiltradoPorCIoNombrePaciente>> {
        return apiClient.get<RespuestaAPI<ColasRespuestaActivasListadoFiltradoPorCIoNombrePaciente>>(`${this.path}/activas`,{
            params:config
        })
    }

    descartarCola(id: string): Promise<RespuestaAPI<Cola>> {
        return apiClient.post(`${this.path}/descartar/${id}`)
    }

    next(): Promise<RespuestaAPI<Cola>> {
        return apiClient.get(`${this.path}/next`)
    }

    setPrioridad(config: ColasParametrosSetPrioridad): Promise<RespuestaAPI<Cola>> {
        return apiClient.post(`${this.path}/set_prioridad/${config.id}`,{
            "prioridad":config.prioridad        
        })
    }

    adicionar(config: Cola): Promise<RespuestaAPI<Cola>> {
        return apiClient.post(`${this.path}/create`,config)
    }

    eliminar(config: string): Promise<RespuestaAPI<any>> {
        return apiClient.delete(`${this.path}/delete/${config}`)
    }

    modificar(config: Cola): Promise<RespuestaAPI<Cola>> {
        return apiClient.put(`${this.path}/update/${config.id}`,config)
    }

    actualizar(config: Cola): Promise<RespuestaAPI<Cola>> {
        return apiClient.put(`${this.path}/update/${config.id}`,config)
    }

    obtener(config: string): Promise<RespuestaAPI<any>> {
        return apiClient.get(`${this.path}/${config}`)
    }
    
}