import { NuevoRestaurantePage } from "../../../../../features/superadmin/pages/NuevoRestaurantePage";
import { crearRestaurante } from "../acciones-restaurante";

// El formulario de alta recibe la acción del servidor. La URL indica si faltaron campos en el envío anterior.
export default async function Page({ searchParams }: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return <NuevoRestaurantePage crearRestaurante={crearRestaurante} faltanCampos={error === "campos"} />;
}
