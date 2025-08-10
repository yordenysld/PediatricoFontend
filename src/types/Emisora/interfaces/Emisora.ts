import type { Cartelera } from "@type/Cartelera/interfaces/Cartelera";

export interface Emisora{
    id?:string;
    nombre:string;
    url:string;  
    foto?:string;
    Cartelera:Cartelera[];
    createdAt:string;
    updateAt:string;
}