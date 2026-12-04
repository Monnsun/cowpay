import { SeccionSuperadminPage } from "../../../../features/superadmin/pages/SeccionSuperadminPage";

// Esta sección reserva el acceso para consultar y moderar reseñas de comensales.
export default function Page() {
  return (
    <SeccionSuperadminPage
      titulo="Reseñas"
      descripcion="Aquí se podrán consultar y moderar las reseñas enviadas por los comensales."
    />
  );
}
