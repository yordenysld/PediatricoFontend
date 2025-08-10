export type JsonApi = { [key: string]: any };

export type ErrorAPI = {
  code: string;
  info: JsonApi;
  msg: string;
};

export interface RespuestaAPI<T> {
  status: string;
  data: T;
  error: ErrorAPI;
}

export interface PaginadoRespuesta<T> {
  current_page: number;
  items: Array<T>;
  per_page: number;
  total_items: number;
  total_page: number;
}

export interface RepositorioBase {}

export interface GestionGenerica extends RepositorioBase {
  adicionar(config: any): Promise<RespuestaAPI<any>>;

  eliminar(config: string): Promise<RespuestaAPI<any>>;

  modificar(config: any): Promise<RespuestaAPI<any>>;

  actualizar(config: any): Promise<RespuestaAPI<any>>;

  obtener(config: string): Promise<RespuestaAPI<any>>;
}
