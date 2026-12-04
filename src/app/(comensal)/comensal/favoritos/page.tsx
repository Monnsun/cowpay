// Ruta privada de restaurantes guardados. La sesión es obligatoria aunque la pantalla aún solo muestre el estado vacío.
import { FavoritosPage } from "../../../../features/comensal/pages/FavoritosPage";
import { requerirSesionComensal } from "../../../../server/auth/comensal";

export default async function Page() {
  await requerirSesionComensal();
  return <FavoritosPage />;
}
