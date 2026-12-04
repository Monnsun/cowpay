// El grupo comparte la exclusión de los buscadores. La comprobación de sesión ocurre dentro de /comensal.
import type { ReactNode } from "react";

export const metadata = { robots: { index: false, follow: false } };

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
