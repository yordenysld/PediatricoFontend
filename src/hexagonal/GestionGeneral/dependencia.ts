import { GestionGeneralCaso } from "./aplicacion/GestionGeneralCasos";
import { GestionGeneralImplementacion } from "./Implementacion/GestionGeneralImplementacion";

import type { TipoGeneral } from "./dominio/types";

const GestionGeneralCasoT:GestionGeneralCaso<TipoGeneral> = new GestionGeneralCaso<TipoGeneral>(new GestionGeneralImplementacion<TipoGeneral>());

export default {GestionGeneralCasoT};