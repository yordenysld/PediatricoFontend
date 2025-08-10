import { CONFIG } from "src/config-global";

import { RolServicesApi } from "../servicio/RolServicesAPI";

export default {
    service:CONFIG.site.liberacion === "api"?new RolServicesApi():null
}