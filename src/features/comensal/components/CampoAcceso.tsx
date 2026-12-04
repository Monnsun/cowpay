"use client";

// Campo obligatorio de los formularios de acceso. Puede revelar la contraseña y enlaza el error del campo para los lectores de pantalla.
import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import styles from "../styles/EntrarPage.module.css";
import { AvisoCampo, useErrorCampo } from "./FormularioAcceso";

type CampoAccesoProps = ComponentPropsWithoutRef<"input"> & {
  id: string;
  etiqueta: string;
  icono?: ReactNode;
  puedeMostrarClave?: boolean;
};

export function CampoAcceso({ etiqueta, icono, puedeMostrarClave, type, ...input }: CampoAccesoProps) {
  const [claveVisible, setClaveVisible] = useState(false);
  const error = useErrorCampo(input.id);
  // Conserva la ayuda original del campo y añade el identificador del error cuando aparece.
  const descripcion = [input["aria-describedby"], error && `${input.id}-error`].filter(Boolean).join(" ");

  return (
    <div className={styles.campo}>
      <label htmlFor={input.id}>{etiqueta}</label>
      <div className={styles.entradaConIcono}>
        {icono}
        <input
          {...input}
          type={claveVisible ? "text" : type}
          aria-invalid={error ? true : input["aria-invalid"]}
          aria-describedby={descripcion || undefined}
          required
        />
        {puedeMostrarClave && (
          <button
            type="button"
            className={styles.verClave}
            aria-label={claveVisible ? "Ocultar contraseña" : "Mostrar contraseña"}
            aria-controls={input.id}
            onClick={() => setClaveVisible(!claveVisible)}
          >
            {claveVisible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
          </button>
        )}
      </div>
      {error && <AvisoCampo campo={input.id} mensaje={error} />}
    </div>
  );
}
