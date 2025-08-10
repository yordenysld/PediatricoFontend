import type{ HttpClient } from "@type/HttpCliente/http-client";
import type { Cartelera } from "@type/Cartelera/interfaces/Cartelera";
import type { PaginatedQueryParams } from "@type/Parametros/parameter";
import type { GetCartelera, ParametrosAddCartelera, ParametrosDeleteCartelera } from "@type/Cartelera/parametros/type";


export class Modelo_Cartelera {
    path:string = `/cartelera`;

    constructor(private http:HttpClient){};

    async list(config:GetCartelera){
        const {date,flag} = config;
        return this.http.get<Cartelera[]>(`${this.path}/${config.idemisora}`,{
            params:{date,flag}
        });
    }

    async getWeek(config:PaginatedQueryParams){
        return this.http.get<Cartelera[]>(`${this.path}/week`,{
            params:{...config}
        });
    }

    async getMonth(config:PaginatedQueryParams){
        return this.http.get<Cartelera[]>(`${this.path}/month`,{
            params:{...config}
        });
    }

    async Add(config:ParametrosAddCartelera){
        return this.http.post<Cartelera>(`${this.path}`,config);
    }

    async Delete(config:ParametrosDeleteCartelera){
        return this.http.delete<Cartelera>(`${this.path}/${config.id}`);
    }

    async Get(config:ParametrosDeleteCartelera){
        return this.http.get<Cartelera>(`${this.path}/${config.id}`,{params:{...config}});
    }

    async Edict(config:ParametrosAddCartelera){
       const {emisoraid,fechaFin,fechaInicio,titulo,color} = config;
        return this.http.patch<Cartelera>(`${this.path}/${config.id}`,{color,emisoraid,fechaFin,fechaInicio,titulo});
    }
}