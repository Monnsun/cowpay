import styles from "../styles/VerificarPage.module.css";

// La verificación es un prototipo de interfaz. La autenticación multifactor queda pendiente.
export function VerificarPage() {
  return (
    <main className={styles.page}>
      <h1>Código de verificación visual</h1>
      <p>Responsable: Santiago Diaz Palma</p>
      <p>Aquí mostraremos: código de verificación visual, no MFA real</p>
    </main>
  );
}
