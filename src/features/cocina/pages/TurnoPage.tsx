import styles from "../styles/TurnoPage.module.css";

// Pantalla en construcción: aquí irá contadores del turno.
// Por ahora muestra el título y quién es el responsable.
export function TurnoPage() {
  return (
    <main className={styles.page}>
      <h1>Contadores del turno</h1>
      <p>Responsable: Santiago Evanz</p>
      <p>Aquí mostraremos: contadores del turno</p>
    </main>
  );
}
