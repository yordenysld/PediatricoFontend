import type{ HttpClient } from "@type/HttpCliente/http-client";
import type { Emisora } from "@type/Emisora/interfaces/Emisora";
import type { PaginatedQueryParams } from "@type/Parametros/parameter";
import type { ParametrerIdEmisora } from "@type/Emisora/parametros/type";

export class Modelo_Emisora {
    path:string = `/emisora`;

    constructor(private http:HttpClient){};

    async list(config:PaginatedQueryParams){
        return this.http.get<Emisora[]>(`${this.path}`,{
            params:{...config}
        });;
    }

    async get(config:ParametrerIdEmisora){
        return this.http.get<Emisora>(`${this.path}/${config.id}`);
    }
}