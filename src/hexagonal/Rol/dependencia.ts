import { RolCasoLista } from "./aplicacion/RolCasoLogin";
import { RolImplemetacion } from "./Implementacion/RolImplementacion";

const rolCasosLista:RolCasoLista = new RolCasoLista(new RolImplemetacion());

export default {rolCasosLista};