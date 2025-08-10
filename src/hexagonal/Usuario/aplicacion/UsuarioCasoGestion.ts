import type { UsuarioRepositorio } from '../dominio/UsuarioRepositorio';
import type { UsuarioParametrosCrear, UsuarioParametrosActualizar } from '../dominio/type';

export class UsuarioCasoGestion {
  constructor(private repositorio: UsuarioRepositorio) {}

  run_actualizar(config: UsuarioParametrosActualizar) {
    return this.repositorio.actualizar(config);
  }

  run_adicionar(config: UsuarioParametrosCrear) {
    return this.repositorio.adicionar(config);
  }

  run_eliminar(id: string) {
    return this.repositorio.eliminar(id);
  }

  run_obtener(id: string) {
    return this.repositorio.obtener(id);
  }
}
