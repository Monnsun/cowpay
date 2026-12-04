import { InicioSuperadminPage } from "../../../features/superadmin/pages/InicioSuperadminPage";
import { requerirSesionSuperadmin } from "../../../server/auth/superadmin";

export default async function Page() {
  // La sesión aporta el nombre del superadmin. Los indicadores del tablero son datos de ejemplo.
  const { user } = await requerirSesionSuperadmin();
  return <InicioSuperadminPage nombre={user.name} />;
}
