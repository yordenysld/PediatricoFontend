import type{ HttpClient } from "@type/HttpCliente/http-client";
import type { Grabacion } from "@type/Grabacion/interfaces/Grabacion";
import type { PaginatedResponse, PaginatedQueryParams } from "@type/Parametros/parameter";

export class Modelo_Grabacion {
    path:string = `/grabaciones`;

    constructor(private http:HttpClient){};

    async list(config:PaginatedQueryParams){
        return this.http.post<PaginatedResponse<Grabacion>>(`${this.path}`,config);
    }
}