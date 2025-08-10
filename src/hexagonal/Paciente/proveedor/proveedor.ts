import { CONFIG } from "src/config-global";

import { AuthServicesAPI } from "../servicio/servicioAPI";

export default {
    service:CONFIG.site.liberacion === "api"?new AuthServicesAPI():null
}