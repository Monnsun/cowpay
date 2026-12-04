import { InicioAdminPage } from "../../../features/admin/pages/InicioAdminPage";
import { obtenerIdentidadAdmin, requerirSesionAdmin } from "../../../server/auth/admin";
import { prisma } from "../../../server/db/prisma";

export default async function Page() {
  const { user } = await requerirSesionAdmin();
  // Solo se cuentan las solicitudes del restaurante sin enlace vigente, que todavía requieren atención.
  const [identidad, solicitudesPendientes] = await Promise.all([
    obtenerIdentidadAdmin(),
    prisma.solicitudClavePersonal.count({
      where: { restauranteId: user.restauranteId, OR: [{ venceEn: null }, { venceEn: { lte: new Date() } }] },
    }),
  ]);
  return <InicioAdminPage {...identidad} solicitudesPendientes={solicitudesPendientes} />;
}
