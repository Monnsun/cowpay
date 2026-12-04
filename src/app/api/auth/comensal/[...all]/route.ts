import { toNextJsHandler } from "better-auth/next-js";
import { authComensal } from "../../../../../server/auth/comensal";

// El segmento [...all] entrega a Better Auth las subrutas de acceso y sesión de comensal.
export const { GET, POST } = toNextJsHandler(authComensal);
