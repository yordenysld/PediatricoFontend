import { CONFIG } from "src/config-global";

import { ColasServicesApi } from "../servicio/ColasServicesAPI";

export default {
    service:CONFIG.site.liberacion === "api"?new ColasServicesApi():null
}