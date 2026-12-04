import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "../db/prisma";
import type { CargoPersonal } from "../../features/personal/cargos";
import { cuentaPersonalActiva } from "./gestion-personal";
import { duracionSesionCowPay, limitarVencimientoSesion } from "./duracion-sesion";

type ModeloPersonal = "Mesero" | "Cocina" | "Cajero";

// Reutiliza el flujo de acceso con tablas, rutas y cookies independientes para cada cargo.
function configurarAccesoPersonal(modelo: ModeloPersonal, area: string, cargo: CargoPersonal) {
  return betterAuth({
    basePath: `/api/auth/${area}`,
    advanced: { cookiePrefix: `cowpay-${area}` },
    // Conecta Better Auth con PostgreSQL por medio de Prisma.
    database: prismaAdapter(prisma, {
      provider: "postgresql",
      transaction: true,
    }),
    user: {
      modelName: modelo,
      additionalFields: {
        restauranteId: { type: "string", required: true },
        activo: { type: "boolean", required: false, defaultValue: true, input: false },
      },
    },
    account: { modelName: `Credencial${modelo}` },
    session: { modelName: `Session${modelo}`, ...duracionSesionCowPay },
    databaseHooks: {
      session: {
        create: {
          before: async (sesion) => (await cuentaPersonalActiva(cargo, sesion.userId))
            ? limitarVencimientoSesion(sesion)
            : false,
        },
      },
    },
    verification: { modelName: `Verificacion${modelo}` },
    emailAndPassword: { enabled: true, autoSignIn: false },
    // Las cuentas y sus cambios se gestionan desde el panel de Admin.
    disabledPaths: ["/sign-up/email", "/update-user"],
    plugins: [nextCookies()],
  });
}

export const accesosPersonal = {
  mesero: {
    auth: configurarAccesoPersonal("Mesero", "mesero", "MESERO"),
    buscarPorCorreo: (email: string) =>
      prisma.mesero.findUnique({ where: { email }, select: { id: true } }),
  },
  cocina: {
    auth: configurarAccesoPersonal("Cocina", "cocina", "COCINA"),
    buscarPorCorreo: (email: string) =>
      prisma.cocina.findUnique({ where: { email }, select: { id: true } }),
  },
  caja: {
    auth: configurarAccesoPersonal("Cajero", "caja", "CAJA"),
    buscarPorCorreo: (email: string) =>
      prisma.cajero.findUnique({ where: { email }, select: { id: true } }),
  },
};
