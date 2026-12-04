import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { username } from "better-auth/plugins";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { prisma } from "../db/prisma";
import { enviarCorreoRestablecimiento } from "./correo-restablecimiento";
import { proveedorGoogleComensal } from "./google-comensal";
import { duracionSesionCowPay, vencimientoAlCrearSesion } from "./duracion-sesion";

// El comensal puede crear su cuenta, iniciar sesión con su usuario y usar Google si está configurado.
export const authComensal = betterAuth({
  basePath: "/api/auth/comensal",
  advanced: { cookiePrefix: "cowpay-comensal" },
  database: prismaAdapter(prisma, {
    provider: "postgresql",
    transaction: true,
  }),
  user: { modelName: "Comensal" },
  account: {
    modelName: "CredencialComensal",
    // Al volver de Google, Better Auth usa la cookie para validar que el navegador inició el flujo.
    storeStateStrategy: "cookie",
  },
  session: { modelName: "SessionComensal", ...duracionSesionCowPay },
  databaseHooks: { session: vencimientoAlCrearSesion },
  verification: { modelName: "VerificacionComensal" },
  emailAndPassword: {
    enabled: true,
    sendResetPassword: enviarCorreoRestablecimiento,
    revokeSessionsOnPasswordReset: true,
  },
  socialProviders: proveedorGoogleComensal ? { google: proveedorGoogleComensal } : {},
  onAPIError: { errorURL: "/login" },
  plugins: [username({ displayUsername: false }), nextCookies()],
});

export const requerirSesionComensal = cache(async () => {
  const sesion = await authComensal.api.getSession({ headers: await headers() });

  if (!sesion) redirect("/login");

  return sesion;
});
