// front/src/components/Navbar/Navbar.jsx
import React, { useState, useContext } from 'react'; 
import { Link, useNavigate } from 'react-router-dom'; 
import ModalLogin from '../ModalLogin/ModalLogin'; 
import styles from './Navbar.module.css'; 
import { UserContext } from '../../context/UserContext'; 

function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false); 
  const navigate = useNavigate(); 
  const { user, logoutUser } = useContext(UserContext); 

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleRegisterClick = (e) => {
    e.preventDefault(); 
    closeModal(); 
    navigate('/register'); 
  };

  const handleLogout = () => {
    logoutUser(); 
    navigate('/'); 
  };

  return (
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
              <Link to="/crear-turno" className={styles.navLink}>AGENDAR TURNO</Link>
            </li>
          </>
        )}

        <li><Link to="/contacto" className={styles.navLink}>CONTACTO</Link></li>
        
        {user ? ( 
          <>
            <li>
              <Link to="/perfil" className={styles.navLink}>PERFIL</Link> 
            </li>
            <li>
              <button onClick={handleLogout} className={styles.navButton}>
                CERRAR SESIÓN
              </button>
            </li>
          </>
        ) : ( 
          <>
            <li>
              <button onClick={openModal} className={styles.navButton}>INGRESAR</button>
            </li>
            <li>
              <button onClick={handleRegisterClick} className={styles.navButton}>REGISTRARSE</button>
            </li>
          </>
        )}
      </ul>

      {isModalOpen && <ModalLogin onClose={closeModal} />}
    </nav>
  );
}

export default Navbar;
