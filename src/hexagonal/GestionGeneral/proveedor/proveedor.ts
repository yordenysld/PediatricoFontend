import { CONFIG } from "src/config-global";

import { GestionGeneralServicesAPI } from "../servicio/servicioAPI";

import type { TipoGeneral } from "../dominio/types";

export default {
    service:CONFIG.site.liberacion === "api"?new GestionGeneralServicesAPI<TipoGeneral>():null
}