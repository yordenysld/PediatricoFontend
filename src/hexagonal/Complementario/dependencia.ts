import { ComplementarioCasoGestion } from "./aplicacion/ComplementarioCasoGestion";
import {ComplementarioImplemetacion  } from "./Implementacion/ComplementarioImplementacion";

const complementarioCasoGestion:ComplementarioCasoGestion = new ComplementarioCasoGestion(new ComplementarioImplemetacion());

export default {complementarioCasoGestion};