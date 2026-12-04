import { NuevoRestaurantePage } from "../../../../../features/superadmin/pages/NuevoRestaurantePage";
import { crearRestaurante } from "../acciones-restaurante";

export default async function Page({ searchParams }: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return <NuevoRestaurantePage crearRestaurante={crearRestaurante} faltanCampos={error === "campos"} />;
}
