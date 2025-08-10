import type { Zona } from "src/hexagonal/Zona/dominio/ZonaInterfaces";

export interface Paciente {
    id?:string;
    ci: string;
    direccion: string;
    nombre: string;
    zona_id?: string;
    zona?:Zona;
}