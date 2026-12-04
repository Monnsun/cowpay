"use client";

import { createAuthClient } from "better-auth/react";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import styles from "../styles/EntrarPage.module.css";

const auth = createAuthClient({ basePath: "/api/auth/superadmin" });

type CampoFormularioProps = {
  id: string;
  etiqueta: string;
  tipo: "email" | "password";
  valorEjemplo: string;
};

function CampoFormulario({
  id,
  etiqueta,
  tipo,
  valorEjemplo,
}: CampoFormularioProps) {
  const [mostrar, setMostrar] = useState(false);
  const esContrasena = tipo === "password";

  return (
    <div className={styles.campo}>
      <label htmlFor={id}>{etiqueta}</label>

      <div className={esContrasena ? styles.entradaContrasena : undefined}>
        <input
          id={id}
          name={id}
          type={esContrasena && mostrar ? "text" : tipo}
          placeholder={valorEjemplo}
          autoComplete={esContrasena ? "current-password" : "username"}
          className={esContrasena ? styles.inputContrasena : undefined}
          required
        />

        {esContrasena && (
          <button
            type="button"
            className={styles.botonOjo}
            onClick={() => setMostrar((visible) => !visible)}
            aria-label={mostrar ? "Ocultar contraseña" : "Mostrar contraseña"}
            aria-pressed={mostrar}
          >
            {mostrar ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
    </div>
  );
}

export function EntrarPage() {
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function iniciarSesion(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    const datos = new FormData(evento.currentTarget);
    const email = String(datos.get("correo") ?? "").trim();
    const password = String(datos.get("clave") ?? "");

    setMensaje("");
    setEnviando(true);

    try {
      const { error } = await auth.signIn.email({ email, password });

      if (error) {
        setMensaje(
          error.status === 401
            ? "Correo o contraseña incorrectos. Intenta de nuevo."
            : "No pudimos iniciar sesión. Intenta de nuevo.",
        );
        return;
      }

      window.location.assign("/superadmin");
    } catch {
      setMensaje("No pudimos conectar con el servidor. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className={styles.pagina}>
      <section className={styles.imagen} aria-hidden="true" />

      <section className={styles.lado}>
        <div className={styles.tarjeta}>
          <h1 className={styles.titulo}>Iniciar sesión</h1>
          <p className={styles.subtitulo}>
            Accede a la administración de CowPay
          </p>

          <form
            className={styles.formulario}
            method="post"
            onSubmit={iniciarSesion}
          >
            <CampoFormulario
              id="correo"
              etiqueta="Correo electrónico"
              tipo="email"
              valorEjemplo="superadmin@cowpay.com"
            />

            <CampoFormulario
              id="clave"
              etiqueta="Contraseña"
              tipo="password"
              valorEjemplo="********"
            />

            <button type="submit" className={styles.boton} disabled={enviando}>
              {enviando ? "Iniciando sesión..." : "Iniciar sesión"}
            </button>

            {mensaje && (
              <p className={styles.error} role="alert">
                {mensaje}
              </p>
            )}
          </form>

          <Link href="/superadmin/recuperar" className={styles.enlace}>
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
      </section>
    </main>
  );
}
