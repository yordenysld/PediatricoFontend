export type AuthParametroLogin = {
  password: string;
  username: string;
};

export type PaginacionConsultaParametre = {
  q?: string;
  page: number;
  per_page: number;
  status?: Array<string>;
  prioridad_min?: number;
  prioridad_max?: number;
  width_associations?: boolean;
};

export type CrearConsulta = {
  idConsulta?: string;
  cola_id: string;
  motivo: string;
  peso: number;
  talla: number;
  temperatura: number;
};
