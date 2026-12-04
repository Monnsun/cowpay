// Ruta privada de reseñas escritas por el comensal. Actualmente presenta la pantalla vacía tras comprobar la sesión.
import { ResenasPage } from "../../../../features/comensal/pages/ResenasPage";
import { requerirSesionComensal } from "../../../../server/auth/comensal";

export default async function Page() {
  await requerirSesionComensal();
  return <ResenasPage />;
}
