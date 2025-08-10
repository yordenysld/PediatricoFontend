import { CONFIG } from "src/config-global";

import { ComplementarioServicesApi } from "../servicio/ComplementarioServicesAPI";

export default {
    service:CONFIG.site.liberacion === "api"?new ComplementarioServicesApi():null
}