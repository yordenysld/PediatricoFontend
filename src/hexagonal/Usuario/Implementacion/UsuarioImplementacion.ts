/* eslint-disable class-methods-use-this */
import type { RespuestaAPI } from 'src/hexagonal/compartir/dominio/compartirInterfaces';

import ConfiguracionProveedor from '../proveedor/RolProveedor';

import type { Usuario } from '../dominio/UsuarioInterfaces';
import type { UsuarioRepositorio } from '../dominio/UsuarioRepositorio';
import type {
  UsuarioParametrosCrear,
  UsuarioRespuestaListado,
  UsuarioParametrosActualizar,
  UsuarioParamtrosCambioContrasena,
  UsuarioParametrosListadoFiltradoUsuarioOrUsername,
} from '../dominio/type';

export class UsuarioImplemetacion implements UsuarioRepositorio {
  cambiarContrasena(config: UsuarioParamtrosCambioContrasena): Promise<RespuestaAPI<{}>> {
    if (ConfiguracionProveedor.service)
      return ConfiguracionProveedor.service.cambiarContrasena(config);
    throw new Error('Method not implemented.');
  }

  adicionar(config: UsuarioParametrosCrear): Promise<RespuestaAPI<Usuario>> {
    if (ConfiguracionProveedor.service) return ConfiguracionProveedor.service.adicionar(config);
    throw new Error('Method not implemented.');
  }

  eliminar(config: string): Promise<RespuestaAPI<Usuario>> {
    if (ConfiguracionProveedor.service) return ConfiguracionProveedor.service.eliminar(config);
    throw new Error('Method not implemented.');
  }

  modificar(config: UsuarioParametrosActualizar): Promise<RespuestaAPI<Usuario>> {
    if (ConfiguracionProveedor.service) return ConfiguracionProveedor.service.modificar(config);
    throw new Error('Method not implemented.');
  }

  actualizar(config: UsuarioParametrosActualizar): Promise<RespuestaAPI<Usuario>> {
    if (ConfiguracionProveedor.service) return ConfiguracionProveedor.service.modificar(config);
    throw new Error('Method not implemented.');
  }

  obtener(config: string): Promise<RespuestaAPI<Usuario>> {
    if (ConfiguracionProveedor.service) return ConfiguracionProveedor.service.obtener(config);
    throw new Error('Method not implemented.');
  }

  // eslint-disable-next-line class-methods-use-this
  lista(
    config: UsuarioParametrosListadoFiltradoUsuarioOrUsername
  ): Promise<RespuestaAPI<UsuarioRespuestaListado>> {
    if (ConfiguracionProveedor.service) return ConfiguracionProveedor.service.lista(config);
    throw new Error('Method not implemented.');
  }
}
