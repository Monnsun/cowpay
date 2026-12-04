// Ruta de seguimiento del pedido. El restaurante y el código de mesa vienen de los segmentos de la URL.
import { EstadoPedidoMesaPage } from "../../../../../../../features/comensal/pages/EstadoPedidoMesaPage";

type PageProps = {
  params: Promise<{ slug: string; code: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug, code } = await params;
  return <EstadoPedidoMesaPage slug={slug} code={code} />;
}
