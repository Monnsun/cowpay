import { toNextJsHandler } from "better-auth/next-js";
import { authCaja } from "../../../../../server/auth/caja";

// Ruta /api/auth/caja/*: aquí Better Auth atiende el inicio y el cierre de sesión de caja.
// El segmento [...all] entrega a Better Auth las subrutas de acceso y sesión de caja.
export const { GET, POST } = toNextJsHandler(authCaja);
