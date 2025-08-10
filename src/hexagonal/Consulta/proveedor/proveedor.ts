import { CONFIG } from "src/config-global";

import { ConsulaServicesAPI } from "../servicio/servicioAPI";

export default {
    service:CONFIG.site.liberacion === "api"?new ConsulaServicesAPI():null
}