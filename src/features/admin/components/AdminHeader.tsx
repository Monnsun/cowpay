import Image from "next/image";
import { AdminNav } from "./AdminNav";
import styles from "../styles/AdminHeader.module.css";

let ruta_del_logo_de_cowpay = "/media/compartido/logo-cowpay-removebg.png";

// La cabecera combina la marca estática con el menú interactivo del panel.
export function AdminHeader() {
  return (
    <header className={styles.header}>
        <Image
          src={ruta_del_logo_de_cowpay}
          alt="Cowpay logo"
          width={240}
          height={65}
          className={styles.logo}
        />
      <AdminNav />
    </header>
  );
}
