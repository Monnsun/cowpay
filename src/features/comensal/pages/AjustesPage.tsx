// Muestra los datos reales del perfil recibidos de la ruta. Cuando Google está disponible, indica si ya se vinculó u ofrece vincularlo.
import { UserRound } from "lucide-react";
import { BotonCerrarSesion } from "../components/BotonCerrarSesion";
import { BotonGoogle } from "../components/BotonGoogle";
import styles from "../styles/InicioComensalPage.module.css";

type AjustesPageProps = {
  nombre: string;
  correo: string;
  googleHabilitado: boolean;
  googleVinculado: boolean;
  errorGoogle?: string;
};

export function AjustesPage({ nombre, correo, googleHabilitado, googleVinculado, errorGoogle }: AjustesPageProps) {
  return (
    <main className={styles.page}>
      <header className={styles.titulo}><h1>Mi perfil</h1></header>
      <section className={styles.tarjeta} aria-labelledby="titulo-perfil">
        <UserRound className={styles.icono} size={22} aria-hidden="true" />
        <h2 id="titulo-perfil">Datos de la cuenta</h2>
        <p>{nombre}</p>
        <p>{correo}</p>
        {googleHabilitado && (
          googleVinculado ? <p>Cuenta de Google vinculada.</p> : (
            <BotonGoogle
              modo="vincular"
              habilitado
              errorGoogle={errorGoogle}
              className={styles.vincularGoogle}
            />
          )
        )}
        <BotonCerrarSesion />
      </section>
    </main>
  );
}
