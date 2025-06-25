// front/src/views/Profile/Profile.jsx
import React, { useContext } from 'react';
import { UserContext } from '../../context/UserContext';
import styles from './Profile.module.css'; 

function Profile() {
  const { user, logoutUser } = useContext(UserContext);

  if (!user) {
   
    return (
      <div className={styles.container}>
        <h2 className={styles.title}>Cargando Perfil...</h2>
        <p>Redirigiendo al login.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Mi Perfil</h2>
      <div className={styles.profileInfo}>
        <p><strong>Nombre:</strong> {user.name}</p>
        <p><strong>Usuario:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>DNI:</strong> {user.nDni}</p>
        <p><strong>Fecha de Nacimiento:</strong> {new Date(user.birthdate).toLocaleDateString()}</p>
        
      </div>
      <button onClick={logoutUser} className={styles.logoutButton}>
        Cerrar Sesión
      </button>
    </div>
  );
}

export default Profile;
