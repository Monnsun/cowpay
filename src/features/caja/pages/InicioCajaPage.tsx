import styles from "../styles/InicioCajaPage.module.css";

// Pantalla en construcción: aquí irá resumen de caja.
// Por ahora muestra el título y quién es el responsable.
export function InicioCajaPage() {
  return (
    <main className={styles.page}>
      <h1>Resumen de caja</h1>
      <p>Responsable: Santiago Evanz</p>
      <p>Aquí mostraremos: resumen de caja</p>
    </main>
  );
}
