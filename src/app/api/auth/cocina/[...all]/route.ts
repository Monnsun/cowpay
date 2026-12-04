import { toNextJsHandler } from "better-auth/next-js";
import { authCocina } from "../../../../../server/auth/cocina";

// Ruta /api/auth/cocina/*: aquí Better Auth atiende el inicio y el cierre de sesión de cocina.
export const { GET, POST } = toNextJsHandler(authCocina);
