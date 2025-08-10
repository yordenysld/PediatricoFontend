import type { RespuestaAPI } from 'src/hexagonal/compartir/dominio/compartirInterfaces';

import { apiClient } from '@lib/api-client';

import type { Usuario } from '../dominio/UsuarioInterfaces';
import type { UsuarioRepositorio } from '../dominio/UsuarioRepositorio';
import type {
  UsuarioParametrosCrear,
  UsuarioRespuestaListado,
  UsuarioParametrosActualizar,
  UsuarioParamtrosCambioContrasena,
  UsuarioParametrosListadoFiltradoUsuarioOrUsername,
} from '../dominio/type';

export class UsuarioServicesApi implements UsuarioRepositorio {
  path: string = '/users';

  lista(
    config: UsuarioParametrosListadoFiltradoUsuarioOrUsername
  ): Promise<RespuestaAPI<UsuarioRespuestaListado>> {
    return apiClient.get<RespuestaAPI<UsuarioRespuestaListado>>(this.path, {
      params: config,
    });
  }

  cambiarContrasena(config: UsuarioParamtrosCambioContrasena): Promise<RespuestaAPI<{}>> {
    return apiClient.post(`${this.path}/change_password`, config);
  }

  adicionar(config: UsuarioParametrosCrear): Promise<RespuestaAPI<Usuario>> {
    return apiClient.post<RespuestaAPI<Usuario>>(`${this.path}/create`, config);
  }

  eliminar(config: string): Promise<RespuestaAPI<any>> {
    return apiClient.delete<RespuestaAPI<any>>(`${this.path}/${config}`);
  }

  modificar(config: UsuarioParametrosActualizar): Promise<RespuestaAPI<Usuario>> {
    return apiClient.post<RespuestaAPI<Usuario>>(`${this.path}/update/${config.id}`, config);
  }

  actualizar(config: UsuarioParametrosActualizar): Promise<RespuestaAPI<Usuario>> {
    return apiClient.post<RespuestaAPI<Usuario>>(this.path, config.id);
  }

  obtener(config: string): Promise<RespuestaAPI<Usuario>> {
    return apiClient.get<RespuestaAPI<Usuario>>(`${this.path}/${config}`);
  }
}
