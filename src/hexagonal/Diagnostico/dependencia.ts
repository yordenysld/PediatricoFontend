import { AuthCasoLogin } from "./aplicacion/AuthCasoLogin";
import { AuthImplementacion } from "./Implementacion/AuthImplementacion";

const loginCaso:AuthCasoLogin = new AuthCasoLogin(new AuthImplementacion());

export default {loginCaso};