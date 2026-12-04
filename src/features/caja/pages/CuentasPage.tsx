import styles from "../styles/CuentasPage.module.css";

// Pantalla en construcción: aquí irá cuentas abiertas.
// Por ahora muestra el título y quién es el responsable.
export function CuentasPage() {
  return (
    <main className={styles.page}>
      <h1>Cuentas abiertas</h1>
      <p>Responsable: Santiago Evanz</p>
      <p>Aquí mostraremos: cuentas abiertas</p>
    </main>
  );
}
