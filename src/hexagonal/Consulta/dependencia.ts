import { ConsultaCasoLogin } from "./aplicacion/ConsultaCasoLogin";
import { ConsultaImplementacion } from "./Implementacion/ConsultaImplementacion";

const gestionConsulta:ConsultaCasoLogin = new ConsultaCasoLogin(new ConsultaImplementacion());

export default {gestionConsulta};