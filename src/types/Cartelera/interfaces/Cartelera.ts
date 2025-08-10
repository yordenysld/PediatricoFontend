import type { Emisora } from "@type/Emisora/interfaces/Emisora";
import type { Grabacion } from "@type/Grabacion/interfaces/Grabacion";


export interface Cartelera{
  id?:string;
  titulo:string;
  fechaInicio:string;
  fechaFin:string;
  emisora:Emisora|string;
  Error :Error[];
  Grabacion:Grabacion[];
  createdAt:string;
  updatedAt:string;
  color:string; 
}