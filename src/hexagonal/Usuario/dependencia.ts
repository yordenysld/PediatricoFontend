import { UsuarioCasoGestion } from "./aplicacion/UsuarioCasoGestion";
import {UsuarioImplemetacion  } from "./Implementacion/UsuarioImplementacion";
import { UsuarioCasoListadoFiltro } from "./aplicacion/UsuarioCasoListadoFiltro";
import { UsuarioCasoCambioContrasena } from "./aplicacion/UsuarioCasoCambioContrasena";

const UsuarioCasosLista:UsuarioCasoListadoFiltro = new UsuarioCasoListadoFiltro(new UsuarioImplemetacion());
const UsuarioCasosGestion:UsuarioCasoGestion = new UsuarioCasoGestion(new UsuarioImplemetacion());
const UsuarioCasosCambioContrasena:UsuarioCasoCambioContrasena = new UsuarioCasoCambioContrasena(new UsuarioImplemetacion())

export default {UsuarioCasosCambioContrasena,UsuarioCasosLista,UsuarioCasosGestion};