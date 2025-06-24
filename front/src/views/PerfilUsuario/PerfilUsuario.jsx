// front/src/views/PerfilUsuario/PerfilUsuario.jsx
import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './PerfilUsuario.module.css';
import { UserContext } from '../../context/UserContext';

function PerfilUsuario() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  if (!user) return null; // Evita renderizado si no hay usuario

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Mi Perfil</h2>

      <div className={styles.infoBox}>
        <p><strong>Nombre:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>DNI:</strong> {user.nDni}</p>
      </div>

      <button
        className={styles.turnoButton}
        onClick={() => navigate('/crear-turno')}
      >
        Agendar Turno
      </button>
    </div>
  );
}

export default PerfilUsuario;
