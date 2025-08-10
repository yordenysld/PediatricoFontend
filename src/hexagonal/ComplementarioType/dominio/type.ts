import type { ConsultaEstados } from "src/hexagonal/Consulta/dominio/ConsultaInterfaces";

import type { Usuario } from "./ComplementarioTypeInterfaces";

export type ColaParametrosCrear = {
    paciente_id: string,
    prioridad: number
}

export type ColasParametrosListadoFiltradoPorCIoNombrePaciente = {
    q:string;
    page:number;
    per_page:number;
    prioridad_min:number;
    prioridad_max:number;
    width_associations:boolean;
}
export type ColaRespuestaLista = {
  data: {
    current_page:number,
    items: [
      
    ],
    "per_page": 0,
    "total_items": 0,
    "total_page": 0
  },
  "error": {},
  "status": "string"
}

type ColaRespuestaItemFiltradoPorCIoNombrePaciente = {
  "activa": true,
  "clasificador": {
    "id": "string",
    "medico": {
      "codigo_profesional": "string",
      "especialidades": [
        {
          "id": "string",
          "nombre": "string"
        }
      ],
      "user_id": "string"
    },
    "name": "string",
    "roles": [
      {
        "description": "string",
        "role": "string"
      }
    ],
    "username": "string"
  },
  "clasificador_id": "string",
  "consulta": {
    "cola": "string",
    "cola_id": "string",
    "complementarios": [
      {
        "complementario_type": {
          "id": "string",
          "nombre": "string"
        },
        "complementario_type_id": "string",
        "consulta_id": "string",
        "id": "string",
        "resultado": "string"
      }
    ],
    consultas_estados: Array<ConsultaEstados>,
    created_at: string,
    diagnosticos: [
      {
        "conducta": true,
        "consulta_id": "string",
        "created_at": "string",
        "enfermedades": [
          {
            "descripcion": "string",
            "enfermedad_type": {
              "enfermedades": [
                "string"
              ],
              "id": "string",
              "nombre": "string"
            },
            "enfermedad_type_id": "string",
            "id": "string",
            "nombre": "string",
            "sintomas": "string"
          }
        ],
        "id": "string",
        "observaciones": "string",
        "tratamientos": [
          {
            "diagnostico_id": "string",
            "dosis": "string",
            "duracion": "string",
            "id": "string",
            "nombre": "string",
            "presentacion": "string"
          }
        ]
      }
    ],
    "id": "string",
    "medico": {
      "id": "string",
      "medico": {
        "codigo_profesional": "string",
        "especialidades": [
          {
            "id": "string",
            "nombre": "string"
          }
        ],
        "user_id": "string"
      },
      "name": "string",
      "roles": [
        {
          "description": "string",
          "role": "string"
        }
      ],
      "username": "string"
    },
    "medico_id": "string",
    "motivo": "string",
    "paciente": {
      "ci": "string",
      "direccion": "string",
      "id": "string",
      "nombre": "string",
      "zona": {
        "id": "string",
        "nombre": "string"
      },
      "zona_id": "string"
    },
    "paciente_id": "string",
    "peso": 0,
    "prioridad": 0,
    "status": "in_progress",
    "talla": 0,
    "temperatura": 0
  },
  "created_at": "string",
  "id": "string",
  "paciente": {
    "ci": "string",
    "direccion": "string",
    "id": "string",
    "nombre": "string",
    "zona": {
      "id": "string",
      "nombre": "string"
    },
    "zona_id": "string"
  },
  "paciente_id": "string",
  "prioridad": 0
}

export type ColasRespuestaActivasListadoFiltradoPorCIoNombrePaciente = {
  data: {
    current_page: number,
    items: Array<ColaRespuestaItemFiltradoPorCIoNombrePaciente>,
    per_page: number,
    total_items: number,
    total_page: number
  },
  error: {[key:string]:any},
  status: string
}

export type UsuarioParamtrosCambioContrasena = {
    id:string
    new_password:string;
    old_password:string;
}

export type UsuarioParametrosActualizar = {
    id:string;
} & UsuarioParametrosCrear

export type UsuarioRespuestaListado = {
    current_page: number,
    items: Array<Usuario>,
    per_page: number,
    total_items: number,
    total_page: number
}