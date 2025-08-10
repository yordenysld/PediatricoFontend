export type ParametrosAddCartelera={
    id?:string;
    titulo:string;
    fechaInicio:string;
    fechaFin:string;
    emisoraid:string;
    color:string;
}

export type ParametrosDeleteCartelera={
    id:string;
}

export enum Flag {
    DIA = 'dia',
    SEMANA = 'semana',
    MES = 'mes',
}

export type GetCartelera = {
    date?:string;
    flag?:Flag;
    idemisora:string;
}
