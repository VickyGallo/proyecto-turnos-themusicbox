// front/src/components/ModalLogin/ModalLogin.jsx
import React from 'react'; 
import ReactDOM from 'react-dom';
import LoginForm from '../LoginForm/LoginForm';
import styles from './ModalLogin.module.css';

function ModalLogin({ onClose }) {
  return ReactDOM.createPortal(
    <div className={styles.modalOverlay} onClick={onClose}>
      {}
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          &times;
        </button>
        {}
        <LoginForm onSuccess={onClose} /> 
      </div>
    </div>,
    document.getElementById('modal-root') 
  );
}

export default ModalLogin;
