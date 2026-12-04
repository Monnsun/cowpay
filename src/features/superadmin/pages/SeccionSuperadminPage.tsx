type SeccionSuperadminPageProps = {
  titulo: string;
  descripcion: string;
};

// Vista común para secciones del panel que por ahora solo explican su alcance.
export function SeccionSuperadminPage({
  titulo,
  descripcion,
}: SeccionSuperadminPageProps) {
  return (
    <main>
      <h1>{titulo}</h1>
      <p>{descripcion}</p>
      <p>Esta sección es informativa; sus funciones se desarrollarán después.</p>
    </main>
  );
}
