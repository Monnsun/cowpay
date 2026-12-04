"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authAdmin } from "./admin";

// Revoca la sesión del navegador antes de volver al acceso de Admin.
export async function cerrarSesionAdmin() {
  await authAdmin.api.signOut({ headers: await headers() });
  redirect("/admin/login");
}
