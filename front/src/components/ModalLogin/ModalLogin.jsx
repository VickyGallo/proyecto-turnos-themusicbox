// front/src/components/ModalLogin/ModalLogin.jsx
import React from 'react';
import LoginForm from '../../components/LoginForm/LoginForm';
import styles from './ModalLogin.module.css';

function ModalLogin({ onClose }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>×</button>
        {/* El título "Iniciar sesión" ahora se maneja dentro de LoginForm directamente */}
        {/* Puedes eliminar este h2 si LoginForm ya tiene su propio título */}
        {/* <h2>Iniciar sesión</h2> */} 
        <LoginForm onSuccess={onClose} />
      </div>
    </div>
  );
}

export default ModalLogin;
