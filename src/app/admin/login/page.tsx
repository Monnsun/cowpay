import { EntrarPage } from "../../../features/admin/pages/EntrarPage";

export const metadata = {
  robots: { index: false, follow: false },
};

// El inicio de sesión queda fuera de (panel) para que pueda abrirse sin una sesión previa.
export default function Page() {
  return <EntrarPage />;
}