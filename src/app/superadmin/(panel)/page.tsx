import { InicioSuperadminPage } from "../../../features/superadmin/pages/InicioSuperadminPage";
import { requerirSesionSuperadmin } from "../../../server/auth/superadmin";

export default async function Page() {
  const { user } = await requerirSesionSuperadmin();
  return <InicioSuperadminPage nombre={user.name} />;
}
