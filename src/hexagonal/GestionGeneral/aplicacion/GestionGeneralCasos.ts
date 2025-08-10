import type { RespuestaAPI } from 'src/hexagonal/compartir/dominio/compartirInterfaces';

import type { ParametroGeneral } from '../dominio/types';
import type { GestionGeneralRepositories } from '../dominio/GestionGeneralRepositorio';

export class GestionGeneralCaso<T> {
  constructor(private repositories: GestionGeneralRepositories) {}

  async run_adicional(config: ParametroGeneral<T>): Promise<RespuestaAPI<T>> {
    return this.repositories.adicionar(config);
  }

  async run_eliminar(config: ParametroGeneral<T>): Promise<RespuestaAPI<any>> {
    return this.repositories.eliminar(config.id || '');
  }

  async run_actualizar(config: ParametroGeneral<T>): Promise<RespuestaAPI<T>> {
    return this.repositories.actualizar(config);
  }

  async run_obtener(config: ParametroGeneral<T>): Promise<RespuestaAPI<T>> {
    return this.repositories.obtener1(config);
  }

  async run_API_General(config: ParametroGeneral<any>): Promise<RespuestaAPI<any>> {
    return this.repositories.API_General(config);
  }
}
