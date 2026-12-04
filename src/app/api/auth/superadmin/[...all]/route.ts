import { toNextJsHandler } from "better-auth/next-js";
import { authSuperAdmin } from "../../../../../server/auth/superadmin";

// El segmento [...all] entrega a Better Auth las subrutas de acceso y sesión de superadmin.
export const { GET, POST } = toNextJsHandler(authSuperAdmin);
// GET -> Inicio session <- Permite conocer eso.
