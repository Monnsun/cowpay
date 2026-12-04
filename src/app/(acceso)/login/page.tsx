// Entrada pública a la cuenta del comensal. El servidor indica si Google está configurado y pasa a la pantalla el error devuelto por ese flujo.
import { EntrarPage } from "../../../features/comensal/pages/EntrarPage";
import { proveedorGoogleComensal } from "../../../server/auth/google-comensal";

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string | string[] }> }) {
  const { error } = await searchParams;
  return <EntrarPage googleHabilitado={Boolean(proveedorGoogleComensal)} errorGoogle={typeof error === "string" ? error : undefined} />;
}
