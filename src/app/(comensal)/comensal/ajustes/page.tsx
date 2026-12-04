// Carga el nombre y el correo desde la sesión. Cuando Google está configurado, consulta las credenciales vinculadas a esa misma cuenta.
import { headers } from "next/headers";
import { AjustesPage } from "../../../../features/comensal/pages/AjustesPage";
import { authComensal, requerirSesionComensal } from "../../../../server/auth/comensal";
import { proveedorGoogleComensal } from "../../../../server/auth/google-comensal";

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string | string[] }> }) {
  const { user } = await requerirSesionComensal();
  const { error } = await searchParams;
  const googleVinculado = proveedorGoogleComensal
    ? (await authComensal.api.listUserAccounts({ headers: await headers() })).some(({ providerId }) => providerId === "google")
    : false;

  return (
    <AjustesPage
      nombre={user.name}
      correo={user.email}
      googleHabilitado={Boolean(proveedorGoogleComensal)}
      googleVinculado={googleVinculado}
      errorGoogle={typeof error === "string" ? error : undefined}
    />
  );
}
