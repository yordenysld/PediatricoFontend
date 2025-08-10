import type { Cartelera } from "@type/Cartelera/interfaces/Cartelera";


export interface Grabacion{
    id?:string;
    nombre:string;
    errores:boolean;
    ruta:string;
    url:string;
    cartelera:Cartelera;
    createdAt:string;
    peso:number;
}