import { SeccionSuperadminPage } from "../../../../features/superadmin/pages/SeccionSuperadminPage";

// Esta sección reserva el acceso para gestionar los planes ofrecidos a los restaurantes.
export default function Page() {
  return (
    <SeccionSuperadminPage
      titulo="Planes"
      descripcion="Aquí se podrán consultar y administrar los planes disponibles para los restaurantes de CowPay."
    />
  );
}
