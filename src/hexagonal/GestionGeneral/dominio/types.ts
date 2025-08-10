import type { Rol } from "src/hexagonal/Rol/dominio/RolInterfaces";
import type { Zona } from "src/hexagonal/Zona/dominio/ZonaInterfaces";
import type { Usuario } from "src/hexagonal/Usuario/dominio/UsuarioInterfaces";
import type { Paciente } from "src/hexagonal/Paciente/dominio/PacienteInterfaces";
import type { Enfermedad } from "src/hexagonal/Enfermedad/dominio/EnfermedadInterfaces";
import type { Tratamiento } from "src/hexagonal/Tratamiento/dominio/TratamientoInterfaces";
import type { Especialidad } from "src/hexagonal/Especialidad/dominio/EspecialidadInterfaces";
import type { EnfermedadType } from "src/hexagonal/EnfermedadType/dominio/EnfermedadTypeInterfaces";

export type ParametroGeneral<T> = {
    url:string;
    data:T;
    id?:string;
    metodo?:"POST"|"GET"|"UPDATE"|"DELETE";
}

export type TipoGeneral = Rol|Tratamiento|Usuario|Zona|Paciente|Especialidad|Enfermedad|EnfermedadType