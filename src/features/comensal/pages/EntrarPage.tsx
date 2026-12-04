"use client";

// Inicio de sesión real del comensal con Better Auth. Acepta correo o nombre de usuario y abre la cuenta cuando la API confirma el acceso.
import { LockKeyhole, UserRound } from "lucide-react";
import Link from "next/link";
import { authComensalClient } from "../auth-client";
import { BotonGoogle } from "../components/BotonGoogle";
import { CampoAcceso } from "../components/CampoAcceso";
import { FormularioAcceso } from "../components/FormularioAcceso";
import { PresentacionAcceso } from "../components/PresentacionAcceso";
import styles from "../styles/EntrarPage.module.css";

async function iniciarSesion(datos: FormData) {
  const identificador = String(datos.get("identificador") ?? "").trim().toLowerCase();
  const password = String(datos.get("password") ?? "");
  const rememberMe = datos.has("recordarme");
  const opciones = { signal: AbortSignal.timeout(25_000) };

  if (!identificador) return "Escribe tu correo electrónico o nombre de usuario.";

  // La arroba decide qué operación de Better Auth recibe las credenciales.
  const { error } = identificador.includes("@")
    ? await authComensalClient.signIn.email({ email: identificador, password, rememberMe }, opciones)
    : await authComensalClient.signIn.username({ username: identificador, password, rememberMe }, opciones);

  if (!error) return null;
  if (error.status === 429) return "Has hecho varios intentos. Espera un momento y vuelve a intentarlo.";
  if (error.status >= 500) return "No pudimos iniciar sesión. Inténtalo de nuevo en un momento.";

  return "El correo, el usuario o la contraseña son incorrectos.";
}

export function EntrarPage({ googleHabilitado, errorGoogle }: { googleHabilitado: boolean; errorGoogle?: string }) {
  return (
    <main className={styles.page}>
      <PresentacionAcceso />
      <section className={styles.acceso} aria-labelledby="titulo-login">
        <div className={`${styles.contenido} ${styles.contenidoLogin}`}>
          <h1 id="titulo-login">
            <span className={styles.soloEscritorio}>¡Bienvenido de vuelta!</span>
            <span className={styles.soloMovil}>Iniciar sesión</span>
          </h1>
          <p className={styles.soloEscritorio}>Entra para ver tus favoritos, tu historial y tus reseñas.</p>
          <FormularioAcceso
            boton="Entrar"
            textoEnviando="Iniciando sesión…"
            alEnviar={iniciarSesion}
            alCompletar={() => window.location.replace("/comensal")}
          >
            <CampoAcceso
              id="identificador"
              name="identificador"
              etiqueta="Correo electrónico o nombre de usuario"
              type="text"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              placeholder="Escribe tu correo o usuario"
              icono={<UserRound size={18} aria-hidden="true" />}
            />
            <CampoAcceso
              id="clave"
              name="password"
              etiqueta="Contraseña"
              type="password"
              autoComplete="current-password"
              enterKeyHint="go"
              placeholder="Escribe tu contraseña"
              icono={<LockKeyhole size={18} aria-hidden="true" />}
              puedeMostrarClave
            />
            <div className={styles.opciones}>
              <label className={styles.recordarme}>
                <input type="checkbox" name="recordarme" />
                <span>Recordarme</span>
              </label>
              <Link href="/recuperar">¿Olvidaste tu contraseña?</Link>
            </div>
          </FormularioAcceso>
          <div className={styles.separador}><span>o</span></div>
          <BotonGoogle habilitado={googleHabilitado} errorGoogle={errorGoogle} />
          {googleHabilitado && (
            <p className={styles.avisoGoogle}>
              Al crear una cuenta con Google, aceptas los <Link href="/legal/terminos">términos de servicio</Link> y la <Link href="/legal/privacidad">política de privacidad</Link>.
            </p>
          )}
          <p className={styles.crearCuenta}>
            ¿No tienes cuenta? <Link href="/registro">Crear cuenta gratis</Link>
          </p>
          <footer className={styles.pieAcceso}>
            <Link href="/" className={styles.volver}>Volver al inicio</Link>
          </footer>
        </div>
      </section>
    </main>
  );
}
