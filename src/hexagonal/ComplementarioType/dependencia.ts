import { ComplementariosTypeCasoGestion } from "./aplicacion/ComplementarioTypeGestion";
import {ComplementarioTypeImplemetacion  } from "./Implementacion/ComplementarioTypeImplementacion";

const ComplementariosTypeCasoGestionIntance:ComplementariosTypeCasoGestion = new ComplementariosTypeCasoGestion(new ComplementarioTypeImplemetacion());
export default {ComplementariosTypeCasoGestionIntance};