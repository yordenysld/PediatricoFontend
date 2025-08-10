import type { RespuestaAPI } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import { apiClient } from "@lib/api-client";

import type { Rol } from "../dominio/RolInterfaces";
import type { RolRepositorio } from "../dominio/RolRepositorio";

export class RolServicesApi implements RolRepositorio{
    path:string = "roles"

    lista(): Promise<RespuestaAPI<Rol>> {
        return apiClient.get<RespuestaAPI<Rol>>(`/${this.path}`)
    }
}