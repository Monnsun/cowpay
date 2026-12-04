// Ruta privada de visitas y recibos. La sesión es obligatoria aunque la pantalla aún solo muestre el estado vacío.
import { HistorialPage } from "../../../../features/comensal/pages/HistorialPage";
import { requerirSesionComensal } from "../../../../server/auth/comensal";

export default async function Page() {
  await requerirSesionComensal();
  return <HistorialPage />;
}
