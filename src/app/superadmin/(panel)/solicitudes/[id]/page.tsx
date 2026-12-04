import { SolicitudDetallePage } from "../../../../../features/superadmin/pages/SolicitudDetallePage";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  // La maqueta muestra el identificador de la URL. La consulta de la solicitud está pendiente.
  const { id } = await params;
  return <SolicitudDetallePage id={id} />;
}
