import type { User } from "@type/Usuario/interfaces/Usuario";
import type{ HttpClient } from "@type/HttpCliente/http-client";
import type { PaginatedResponse, PaginatedQueryParams } from "@type/Parametros/parameter";
import type { ParameterIdUsuario, ParameterDataUsuario, ParameterUsuarioListadoRespuesta, ParameterUsuarioCambiarContrasena } from "@type/Usuario/parametros/type";

export class Modelo_Usuario {
    path:string = `/users`;

    constructor(private http:HttpClient){};

    async list(config:PaginatedQueryParams){
        const response = await this.http.get<PaginatedResponse<ParameterUsuarioListadoRespuesta>>(`${this.path}`,{
            params:{...config}
        })
        return {
            ...response,
            data: response.data.map<User>((user)=>({...user,role:user.roles[0].nombre }))
        }
    }

    async get(config:ParameterIdUsuario){
        const configUser = await this.http.get<ParameterUsuarioListadoRespuesta>(`${this.path}/${config.term}`);
        return {
            ...configUser,
            role:configUser.roles[0].nombre
        } as User;
    }

    async cambiarContrasena(config:ParameterUsuarioCambiarContrasena){
        return this.http.post<User>(`${this.path}/${config.term}`,config);
    }

    async editar(config:ParameterDataUsuario){
        const {file,nombre,roles,username,active,email,id} = config;
        const formData = new FormData();
        formData.append('nombre',nombre); 
        roles.forEach((str, index) => { formData.append(`roles[${index}]`, str); });
        formData.append('username',username);
        formData.append('email',email as string);
        formData.append('file',file as File);
        return this.http.patch<User>(`${this.path}/${id}`,formData,{
            headers:{
             'Content-Type': 'multipart/form-data'
            },
            data:{
               active 
            }
        });
    }

    async add(config:ParameterDataUsuario){
        const {nombre,file,password,roles,username,active,email} = config;
        const formData = new FormData();
        formData.append('nombre',nombre);
        formData.append('password',password);
        roles.forEach((str, index) => { formData.append(`roles[${index}]`, str); });
        formData.append('username',username);
        formData.append('email',email as string);
        formData.append('file',file as File);
        return this.http.post<User>(`${this.path}`,formData,{
            headers:{
                'Content-Type': 'multipart/form-data'
            },
            data:{
                active
            }
        });
    }

    async get_roles(){
        return this.http.get<string[]>(`${this.path}`);
    }

    async delete(config:ParameterIdUsuario){
      return this.http.delete(`${this.path}/${config.term}`);
    }
}