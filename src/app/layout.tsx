import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  icons: { icon: "/media/compartido/logo-cowpay-removebg.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
