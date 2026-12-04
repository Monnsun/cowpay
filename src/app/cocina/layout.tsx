import type { ReactNode } from "react";

// Las páginas de cocina son privadas: se le pide a Google que no las muestre.
export const metadata = { robots: { index: false, follow: false } };

type LayoutProps = { children: ReactNode };

// Layout de todo /cocina: solo pasa el contenido. Cada grupo de rutas pone su diseño.
export default function Layout({ children }: LayoutProps) {
  return <>{children}</>;
}
