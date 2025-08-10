import type { RespuestaAPI } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import { apiClient } from "@lib/api-client";

import type { ComplementarioType } from "../dominio/ComplementarioTypeInterfaces";
import type { ComplementarioTypeRepositorio } from "../dominio/ComplementarioTypeRepositorio";

export class ComplementarioTypeServicesApi implements ComplementarioTypeRepositorio{
    path:string = "/complementario_types"

    list(): Promise<RespuestaAPI<ComplementarioType[]>> {
        return apiClient.get<RespuestaAPI<ComplementarioType[]>>(this.path)
    }

    adicionar(config:ComplementarioType ): Promise<RespuestaAPI<ComplementarioType>> {
        return apiClient.post<RespuestaAPI<ComplementarioType>>(`${this.path}/create`,config)
    }

    eliminar(config: string): Promise<RespuestaAPI<any>> {
       return apiClient.delete<RespuestaAPI<any>>(`${this.path}/${config}`)
    }

    modificar(config: ComplementarioType): Promise<RespuestaAPI<{}>> {
        return apiClient.post<RespuestaAPI<{}>>(`${this.path}/update/${config.id}`,config)
    }

    actualizar(config: ComplementarioType): Promise<RespuestaAPI<{}>> {
        return apiClient.post<RespuestaAPI<{}>>(`${this.path}/update/${config.id}`,config)
    }

    obtener(config: string): Promise<RespuestaAPI<ComplementarioType>> {
        return apiClient.get<RespuestaAPI<ComplementarioType>>(`${this.path}/${config}`)
    }
}