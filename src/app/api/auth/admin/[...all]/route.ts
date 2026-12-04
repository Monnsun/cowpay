import { toNextJsHandler } from "better-auth/next-js";
import { authAdmin } from "../../../../../server/auth/admin";

// El segmento [...all] entrega a Better Auth las subrutas de acceso y sesión de admin.
export const { GET, POST } = toNextJsHandler(authAdmin);
