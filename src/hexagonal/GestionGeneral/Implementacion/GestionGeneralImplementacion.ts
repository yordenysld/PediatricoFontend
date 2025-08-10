/* eslint-disable class-methods-use-this */
import type { RespuestaAPI } from 'src/hexagonal/compartir/dominio/compartirInterfaces';

import ConfigProveedor from '../proveedor/proveedor';

import type { TipoGeneral, ParametroGeneral } from '../dominio/types';
import type { GestionGeneralRepositories } from '../dominio/GestionGeneralRepositorio';

export class GestionGeneralImplementacion<T extends TipoGeneral>
  implements GestionGeneralRepositories
{
  API_General(config: ParametroGeneral<any>): Promise<RespuestaAPI<any>> {
    if (ConfigProveedor.service) return ConfigProveedor.service.API_General(config);
    throw new Error('Method not implemented.');
  }

  adicionar(config: ParametroGeneral<T>): Promise<RespuestaAPI<any>> {
    if (ConfigProveedor.service) return ConfigProveedor.service.adicionar(config);
    throw new Error('Method not implemented.');
  }

  eliminar(config: string): Promise<RespuestaAPI<any>> {
    if (ConfigProveedor.service) return ConfigProveedor.service.eliminar(config);
    throw new Error('Method not implemented.');
  }

  modificar(config: ParametroGeneral<T>): Promise<RespuestaAPI<any>> {
    if (ConfigProveedor.service) return ConfigProveedor.service.modificar(config);
    throw new Error('Method not implemented.');
  }

  actualizar(config: ParametroGeneral<T>): Promise<RespuestaAPI<any>> {
    if (ConfigProveedor.service) return ConfigProveedor.service.modificar(config);
    throw new Error('Method not implemented.');
  }

  obtener(config: string): Promise<RespuestaAPI<any>> {
    if (ConfigProveedor.service) return ConfigProveedor.service.obtener(config);
    throw new Error('Method not implemented.');
  }

  obtener1(config: ParametroGeneral<any>): Promise<RespuestaAPI<any>> {
    if (ConfigProveedor.service) return ConfigProveedor.service.obtener1(config);
    throw new Error('Method not implemented.');
  }
}
