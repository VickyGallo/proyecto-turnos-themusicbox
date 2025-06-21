// front/src/components/Navbar/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css'; // Importa el archivo CSS Module

function Navbar() {
  return (
    <nav className={styles.navbar}>
      {/* Logo o Título de la App */}
      <Link to="/" className={styles.brandLink}>
        <img src="/Logo Magenta.png" alt="The Music Box Logo" className={styles.logo} />
        <h1 className={styles.title}>The Music Box</h1>
      </Link>

      {/* Navegación */}
      <ul className={styles.navList}>
        <li>
          <Link to="/" className={styles.navLink}>HOME</Link>
        </li>
        <li>
          <Link to="/mis-turnos" className={styles.navLink}>MIS TURNOS</Link>
        </li>
        <li>
          <Link to="/contacto" className={styles.navLink}>CONTACTO</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
