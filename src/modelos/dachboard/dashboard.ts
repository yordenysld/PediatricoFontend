import type{ HttpClient } from "@type/HttpCliente/http-client";
import type { ParameterResourceDashboard } from "@type/Dashbord/parametros/types";

export class Modelo_Dashboard {
    path:string = `/dashboard`;

    constructor(private http:HttpClient){};

    async resource(){
        return this.http.get<ParameterResourceDashboard>(`${this.path}/recursos`);
    }
}