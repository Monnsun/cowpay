// Ruta pública para crear una cuenta de comensal. La configuración del servidor determina si se ofrece el registro con Google.
import { RegistroPage } from "../../../features/comensal/pages/RegistroPage";
import { proveedorGoogleComensal } from "../../../server/auth/google-comensal";

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string | string[] }> }) {
  const { error } = await searchParams;
  return <RegistroPage googleHabilitado={Boolean(proveedorGoogleComensal)} errorGoogle={typeof error === "string" ? error : undefined} />;
}
