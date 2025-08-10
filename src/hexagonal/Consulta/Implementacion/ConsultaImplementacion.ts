/* eslint-disable class-methods-use-this */
import type { RespuestaAPI, PaginadoRespuesta } from "src/hexagonal/compartir/dominio/compartirInterfaces";

import proveedor from "../proveedor/proveedor"

import type { Consulta } from "../dominio/ConsultaInterfaces";
import type { ConsoltaRepositories } from "../dominio/ConsultaRepositorio";
import type { CrearConsulta, PaginacionConsultaParametre } from "../dominio/types";

export class ConsultaImplementacion implements ConsoltaRepositories {
    
    consultas(config: PaginacionConsultaParametre): Promise<RespuestaAPI<PaginadoRespuesta<Consulta>>> {
        if(proveedor.service)
            return proveedor.service.consultas(config);
        throw new Error("Method not implemented.");
    }

    finalizarConsultas(id: string): Promise<RespuestaAPI<Consulta>> {
        if(proveedor.service)
            return proveedor.service.finalizarConsultas(id);
        throw new Error("Method not implemented.");
    }

    consultasMedicos(idMedico: string): Promise<RespuestaAPI<Consulta[]>> {
        if(proveedor.service)
            return proveedor.service.consultasMedicos(idMedico);
        throw new Error("Method not implemented.");
    }

    proximo(): Promise<RespuestaAPI<Consulta>> {
        if(proveedor.service)
            return proveedor.service.proximo();
        throw new Error("Method not implemented.");
    }

    reatender(idConsulta: string): Promise<RespuestaAPI<Consulta>> {
        if(proveedor.service)
            return proveedor.service.reatender(idConsulta);
        throw new Error("Method not implemented.");
    }

    setStandBy(idConsulta: string): Promise<RespuestaAPI<Consulta>> {
        if(proveedor.service)
            return proveedor.service.setStandBy(idConsulta);
        throw new Error("Method not implemented.");
    }

    setWaiting(idConsulta: string): Promise<RespuestaAPI<Consulta>> {
        if(proveedor.service)
            return proveedor.service.setWaiting(idConsulta);
        throw new Error("Method not implemented.");
    }

    adicionar(config: CrearConsulta): Promise<RespuestaAPI<Consulta>> {
        if(proveedor.service)
            return proveedor.service.adicionar(config);
        throw new Error("Method not implemented.");
    }

    eliminar(config: string): Promise<RespuestaAPI<any>> {
        if(proveedor.service)
            return proveedor.service.eliminar(config);
        throw new Error("Method not implemented.");
    }

    modificar(config: CrearConsulta): Promise<RespuestaAPI<Consulta>> {
        if(proveedor.service)
            return proveedor.service.modificar(config);
        throw new Error("Method not implemented.");
    }

    actualizar(config: CrearConsulta): Promise<RespuestaAPI<Consulta>> {
        if(proveedor.service)
            return proveedor.service.modificar(config);
        throw new Error("Method not implemented.");
    }

    obtener(config: string): Promise<RespuestaAPI<Consulta>> {
        if(proveedor.service)
            return proveedor.service.obtener(config);
        throw new Error("Method not implemented.");
    }
}