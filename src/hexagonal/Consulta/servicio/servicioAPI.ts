import type { RespuestaAPI, PaginadoRespuesta } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import { apiClient } from "@lib/api-client"

import type { Consulta } from "../dominio/ConsultaInterfaces";
import type { ConsoltaRepositories } from "../dominio/ConsultaRepositorio";
import type { CrearConsulta, PaginacionConsultaParametre } from "../dominio/types";

export class ConsulaServicesAPI implements ConsoltaRepositories {
    path:string = "consultas";

    consultas(config: PaginacionConsultaParametre): Promise<RespuestaAPI<PaginadoRespuesta<Consulta>>> {
        return apiClient.get<RespuestaAPI<PaginadoRespuesta<Consulta>>>(`${this.path}`,{
            params:config
        });
    }

    finalizarConsultas(id: string): Promise<RespuestaAPI<Consulta>> {
        return apiClient.post<RespuestaAPI<Consulta>>(`${this.path}`,{
            id
        });
    }

    consultasMedicos(idMedico: string): Promise<RespuestaAPI<Consulta[]>> {
        return apiClient.post<RespuestaAPI<Consulta[]>>(`${this.path}/${idMedico}`);
    }

    proximo(): Promise<RespuestaAPI<Consulta>> {
        return apiClient.post<RespuestaAPI<Consulta>>(`${this.path}/next`);
    }

    reatender(idConsulta: string): Promise<RespuestaAPI<Consulta>> {
        return apiClient.post<RespuestaAPI<Consulta>>(`${this.path}/re_atender/${idConsulta}`);
    }

    setStandBy(idConsulta: string): Promise<RespuestaAPI<Consulta>> {
        return apiClient.post<RespuestaAPI<Consulta>>(`${this.path}/set_stand_by/${idConsulta}`);
    }

    setWaiting(idConsulta: string): Promise<RespuestaAPI<Consulta>> {
        return apiClient.post<RespuestaAPI<Consulta>>(`${this.path}/set_waiting/${idConsulta}`);
    }

    adicionar(config: CrearConsulta): Promise<RespuestaAPI<any>> {
        return apiClient.post<RespuestaAPI<Consulta>>(`${this.path}/create`,config);
    }

    eliminar(config: string): Promise<RespuestaAPI<any>> {
        return apiClient.delete<RespuestaAPI<Consulta>>(`${this.path}/detele/${config}`);
    }

    modificar(config: CrearConsulta): Promise<RespuestaAPI<any>> {
        return apiClient.post<RespuestaAPI<Consulta>>(`${this.path}/update/${config.idConsulta}`,config);
    }

    actualizar(config: CrearConsulta): Promise<RespuestaAPI<any>> {
        return apiClient.post<RespuestaAPI<Consulta>>(`${this.path}/update/${config.idConsulta}`,config);
    }

    obtener(config: string): Promise<RespuestaAPI<any>> {
        return apiClient.get<RespuestaAPI<Consulta>>(`${this.path}/${config}`);
    }
} 
