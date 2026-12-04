import type { ReactNode } from "react";
import { AdminShell } from "../../../features/admin/components/AdminShell";
import { requerirSesionAdmin } from "../../../server/auth/admin";

export const metadata = { robots: { index: false, follow: false } };

// El grupo (panel) aplica la sesión y la estructura común solo a las pantallas privadas.
export default async function Layout({ children }: { children: ReactNode }) {
  await requerirSesionAdmin();
  return <AdminShell>{children}</AdminShell>;
}
