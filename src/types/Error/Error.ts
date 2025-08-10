import type { Cartelera } from "@type/Cartelera/interfaces/Cartelera";

export interface Error {
    id?:string;
    mensaje:string;
    cartelera:Cartelera;
    createdAt:string;
}