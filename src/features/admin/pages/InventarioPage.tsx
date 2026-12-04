import styles from "../styles/InventarioPage.module.css";

// La página reserva el espacio para listar y editar ingredientes.
export function InventarioPage() {
  return (
    <main className={styles.page}>
      <h1>Lista y formulario de ingredientes</h1>
      <p>Responsable: Santiago Diaz Palma</p>
      <p>Aquí mostraremos: lista y formulario de ingredientes</p>
    </main>
  );
}
