import Link from "next/link";

// Next.js muestra esta página al no encontrar la ruta o si una página llama a notFound().
export default function NotFound() {
  return (
    <main>
      <h1>Página no encontrada</h1>
      <p>Esta dirección no existe en Cowpay</p>
      <Link href="/">Volver al inicio</Link>
    </main>
  );
}
