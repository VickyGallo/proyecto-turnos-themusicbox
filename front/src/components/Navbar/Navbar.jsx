// front/src/components/Navbar/Navbar.jsx
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import styles from './Navbar.module.css';
import ModalLogin from '../ModalLogin/ModalLogin';
import { UserContext } from '../../context/UserContext'; 

function Navbar() {
  const [showModal, setShowModal] = useState(false);
  const { user, logoutUser } = useContext(UserContext); 
  const navigate = useNavigate(); 

  const openLogin = () => setShowModal(true);
  const closeLogin = () => setShowModal(false);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <>
      <nav className={styles.navbar}>
        <Link to="/" className={styles.brandLink}>
          <img src="/Logo Magenta.png" alt="The Music Box Logo" className={styles.logo} />
          <h1 className={styles.title}>The Music Box</h1>
        </Link>

        <ul className={styles.navList}>
          <li><Link to="/" className={styles.navLink}>HOME</Link></li>

          {user && (
            <>
              <li>
                <Link to="/mis-turnos" className={styles.navLink}>MIS TURNOS</Link>
              </li>
              <li>
                <Link to="/crear-turno" className={styles.navLink}>AGENDAR TURNO</Link> {}
              </li>
            </>
          )}

          <li><Link to="/contacto" className={styles.navLink}>CONTACTO</Link></li>
          
          {user ? ( 
            <>
              <li>
                <Link to="/perfil" className={styles.navLink}>PERFIL</Link> {}
              </li>
              <li>
                <button onClick={handleLogout} className={styles.navLink} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  CERRAR SESIÓN
                </button>
              </li>
            </>
          ) : (
            <li>
              <button onClick={openLogin} className={styles.navLink} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                INGRESAR
              </button>
            </li>
          )}
        </ul>
      </nav>

      {showModal && <ModalLogin onClose={closeLogin} />}
    </>
  );
}

export default Navbar;
