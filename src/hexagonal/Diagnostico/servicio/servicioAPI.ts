import type { RespuestaAPI } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import { apiClient } from "@lib/api-client"

import type { AuthUser } from "../dominio/DiagnosticoInterfaces";
import type { AuthParametroLogin } from "../dominio/types";
import type { AuthRepositories } from "../dominio/DiagnosticoRepositorio";

export class AuthServicesAPI implements AuthRepositories {
    path:string = "auth";

    login(config: AuthParametroLogin): Promise<RespuestaAPI<AuthUser>> {
        return apiClient.post<RespuestaAPI<AuthUser>>(`/${this.path}/login`,config);
    }
} 
