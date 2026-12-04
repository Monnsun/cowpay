import { MeseroInicioPage } from "../../../features/mesero/pages/MeseroInicioPage";
import { requerirSesionMesero } from "../../../server/auth/mesero";

// Comprueba la sesión en el servidor antes de abrir el resumen del salón.
export default async function Page() {
  await requerirSesionMesero();
  return <MeseroInicioPage />;
}
