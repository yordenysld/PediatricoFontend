import { CONFIG } from "src/config-global";

import { UsuarioServicesApi } from "../servicio/UsuarioServicesAPI";

export default {
    service:CONFIG.site.liberacion === "api"?new UsuarioServicesApi():null
}