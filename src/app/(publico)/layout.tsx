// Marco del sitio público. Inserta cada página entre la navegación y el pie compartidos.
import type { ReactNode } from "react";
import { FooterPublico } from "../../features/publico/components/FooterPublico";
import { NavPublico } from "../../features/publico/components/NavPublico";
import styles from "../../features/publico/styles/PublicoLayout.module.css";

type PublicoLayoutProps = { children: ReactNode };

export default function PublicoLayout({ children }: PublicoLayoutProps) {
  return (
    <div className={styles.layout}>
      <NavPublico />
      <div className={styles.contenido}>{children}</div>
      <FooterPublico />
    </div>
  );
}
