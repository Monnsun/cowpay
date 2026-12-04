// Marco de /comensal. Obtiene el nombre de la sesión y mantiene la búsqueda compartida mientras se navega dentro de la cuenta.
import type { ReactNode } from "react";
import { BusquedaComensal } from "../../../features/comensal/components/BusquedaComensal";
import { NavCuentaComensal } from "../../../features/comensal/components/NavCuentaComensal";
import styles from "../../../features/comensal/styles/InicioComensalPage.module.css";
import { requerirSesionComensal } from "../../../server/auth/comensal";

export default async function Layout({ children }: { children: ReactNode }) {
  // El servidor comprueba la sesión antes de mostrar cualquier página de este panel.
  // Si falta o venció, requerirSesionComensal redirige a /login.
  const { user } = await requerirSesionComensal();

  return (
    <div className={styles.cuenta}>
      <BusquedaComensal>
        <NavCuentaComensal nombre={user.name} />
        {children}
      </BusquedaComensal>
    </div>
  );
}
