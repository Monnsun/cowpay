"use server";

import { headers } from "next/headers";
import { redirect, RedirectType } from "next/navigation";
import { authComensal } from "./comensal";

export async function cerrarSesionComensal() {
  await authComensal.api.signOut({ headers: await headers() });
  // Reemplaza la entrada actual del historial al salir del área privada.
  redirect("/login", RedirectType.replace);
}
