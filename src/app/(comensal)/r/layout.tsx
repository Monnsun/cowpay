// Marco de las rutas de mesa bajo /r. Coloca los enlaces de ejemplo encima de cada pantalla.
import type { ReactNode } from "react";
import { ComensalHeader } from "../../../features/comensal/components/ComensalHeader";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <ComensalHeader />
      {children}
    </>
  );
}
