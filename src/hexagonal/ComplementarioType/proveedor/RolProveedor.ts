import { CONFIG } from "src/config-global";

import { ComplementarioTypeServicesApi } from "../servicio/ComplementarioTypeServicesAPI";

export default {
    service:CONFIG.site.liberacion === "api"?new ComplementarioTypeServicesApi():null
}