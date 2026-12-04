// Delega el cierre de la sesión al servidor, que invalida la sesión de Better Auth y vuelve al formulario de ingreso.
import { LogOut } from "lucide-react";
import { cerrarSesionComensal } from "../../../server/auth/comensal-actions";
import styles from "../styles/InicioComensalPage.module.css";

export function BotonCerrarSesion() {
  return (
    <form action={cerrarSesionComensal}>
      <button type="submit" className={styles.cerrarSesion}>
        <LogOut size={17} aria-hidden="true" /> Cerrar sesión
      </button>
    </form>
  );
}
