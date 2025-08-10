/* eslint-disable class-methods-use-this */
import type { RespuestaAPI } from 'src/hexagonal/compartir/dominio/compartirInterfaces';

import { apiClient } from '@lib/api-client';

import type { ParametroGeneral } from '../dominio/types';
import type { GestionGeneralRepositories } from '../dominio/GestionGeneralRepositorio';

export class GestionGeneralServicesAPI<T> implements GestionGeneralRepositories {
  API_General(config: ParametroGeneral<any>): Promise<RespuestaAPI<any>> {
    switch (config.metodo) {
      case 'POST': {
        return apiClient.post<RespuestaAPI<any>>(config.url, config.data);
      }
      case 'GET': {
        return apiClient.get<RespuestaAPI<any>>(config.url, {
          params: config.data,
        });
      }
      case 'UPDATE': {
        return apiClient.put<RespuestaAPI<any>>(config.url, config.data);
      }
      default: {
        return apiClient.delete<RespuestaAPI<any>>(config.url, config.data);
      }
    }
  }

  adicionar(config: ParametroGeneral<T>): Promise<RespuestaAPI<T>> {
    return apiClient.post<RespuestaAPI<T>>(config.url, config.data);
  }

  eliminar(config: string): Promise<RespuestaAPI<any>> {
    return apiClient.delete<RespuestaAPI<any>>(config);
  }

  modificar(config: ParametroGeneral<T>): Promise<RespuestaAPI<any>> {
    return apiClient.post<RespuestaAPI<T>>(config.url, config.data);
  }

  actualizar(config: ParametroGeneral<T>): Promise<RespuestaAPI<any>> {
    return apiClient.post<RespuestaAPI<T>>(config.url, config.data);
  }

  obtener(config: string): Promise<RespuestaAPI<any>> {
    return apiClient.get<RespuestaAPI<any>>(config);
  }

  obtener1(config: ParametroGeneral<any>): Promise<RespuestaAPI<any>> {
    return apiClient.get<RespuestaAPI<any>>(`${config.url}/${config.id}`);
  }
}
