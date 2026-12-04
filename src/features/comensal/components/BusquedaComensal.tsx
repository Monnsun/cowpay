"use client";

// Mantiene un solo texto de búsqueda para los campos de escritorio y móvil y el catálogo de la cuenta.
import { Search } from "lucide-react";
import { createContext, useContext, useState, type ReactNode, type SubmitEvent } from "react";
import styles from "../styles/InicioComensalPage.module.css";

const ContextoBusqueda = createContext<{
  busqueda: string;
  setBusqueda: (valor: string) => void;
} | null>(null);

export function BusquedaComensal({ children }: { children: ReactNode }) {
  const [busqueda, setBusqueda] = useState("");

  return (
    <ContextoBusqueda.Provider value={{ busqueda, setBusqueda }}>
      {children}
    </ContextoBusqueda.Provider>
  );
}

export function useBusquedaComensal() {
  const contexto = useContext(ContextoBusqueda);

  if (!contexto) {
    throw new Error("La búsqueda debe estar dentro del área de Comensal.");
  }

  return contexto;
}

export function BuscadorComensal({ className }: { className: string }) {
  const { busqueda, setBusqueda } = useBusquedaComensal();

  function irAResultados(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    // Los resultados ya cambian al escribir. Enviar el formulario solo lleva al catálogo en la misma página.
    document.getElementById("cerca-de-ti")?.scrollIntoView({ block: "start" });
  }

  return (
    <form role="search" className={`${styles.buscador} ${className}`} onSubmit={irAResultados}>
      <Search size={17} aria-hidden="true" />
      <input
        type="search"
        aria-label="Buscar por nombre de restaurante, cocina o plato"
        placeholder="Buscar restaurante o plato"
        value={busqueda}
        onChange={(evento) => setBusqueda(evento.target.value)}
      />
    </form>
  );
}
