import type { RespuestaAPI } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import { apiClient } from "@lib/api-client";

import type { Complementario } from "../dominio/ComplementarioInterfaces";
import type { ComplementarioRepositorio } from "../dominio/ComplementarioRepositorio";

export class ComplementarioServicesApi implements ComplementarioRepositorio{
    path:string = "/complementarios"

    listaComplementarioDadaConsulta(idConsulta:string): Promise<RespuestaAPI<Array<Complementario>>> {
        return apiClient.get<RespuestaAPI<Array<Complementario>>>(`${this.path}/consulta/${idConsulta}`)
    }

    adicionar(config: Complementario): Promise<RespuestaAPI<Complementario>> {
        return apiClient.post<RespuestaAPI<Complementario>>(`${this.path}/create`,config)
    }

    eliminar(config: string): Promise<RespuestaAPI<any>> {
       return apiClient.delete<RespuestaAPI<any>>(`${this.path}/delete/${config}`)
    }

    modificar(config: Complementario): Promise<RespuestaAPI<Complementario>> {
        return apiClient.post<RespuestaAPI<Complementario>>(`${this.path}/update/${config.id}`,config)
    }

    actualizar(config: Complementario): Promise<RespuestaAPI<Complementario>> {
        return apiClient.post<RespuestaAPI<Complementario>>(`${this.path}/update/${config.id}`,config)
    }

    obtener(config: string): Promise<RespuestaAPI<Complementario>> {
        return apiClient.get<RespuestaAPI<Complementario>>(`${this.path}/${config}`)
    }
}