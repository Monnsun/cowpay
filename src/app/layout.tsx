import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  icons: { icon: "/media/compartido/logo-cowpay-removebg.png" },
};

// Todos los grupos de rutas comparten el idioma y los estilos de esta página raíz.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
