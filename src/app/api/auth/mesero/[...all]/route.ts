import { toNextJsHandler } from "better-auth/next-js";
import { authMesero } from "../../../../../server/auth/mesero";

// Esta ruta recibe las llamadas de Better Auth bajo /api/auth/mesero y las pasa al servidor de autenticacion.
// El segmento [...all] entrega a Better Auth las subrutas de acceso y sesión de mesero.
export const { GET, POST } = toNextJsHandler(authMesero);
