import type { ApiClient } from "@lib/api-client";
import type{ HttpClient } from "@type/HttpCliente/http-client";
import type { TypeRolesUser } from "@global-state/auth/sections/auth-view-state";
import type{ AuthsUser,AuthsResponse } from "@global-state/auth/sections/auth-view-action-types";

import {jwtDecode} from 'jwt-decode';

export class Modelo_Auth {
    path:string = `/auth`;

    constructor(private http:HttpClient){};

    async autentication(config:AuthsUser){
        const results = await this.http.post<AuthsResponse>(`${this.path}/login`,config);
        (this.http as ApiClient).setToken(results.accessToken);
        const decodesToken:{userId:string} = jwtDecode(results.accessToken)
        return {...config,id:decodesToken.userId};
    }

    async get_roles(){
        return this.http.get<TypeRolesUser[]>(`${this.path}/roles`);
    }
}