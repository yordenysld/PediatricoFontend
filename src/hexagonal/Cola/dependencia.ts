import { ColaCasoGestion } from "./aplicacion/ColaCasoGestion";
import {ColaImplemetacion  } from "./Implementacion/ColasImplementacion";


const colaCasoGestion:ColaCasoGestion = new ColaCasoGestion(new ColaImplemetacion());

export default {colaCasoGestion};