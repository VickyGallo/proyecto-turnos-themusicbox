// front/src/components/AppointmentCard/AppointmentCard.jsx
import React from 'react';
import styles from './AppointmentCard.module.css'; // Importa el archivo CSS Module

function AppointmentCard({ turnos }) {
  // Determina las clases CSS basadas en el estado
  const cardClass = turnos.estado === 'CANCELADO' ? styles.cancelledCard : styles.activeCard;
  const statusClass = turnos.estado === 'CANCELADO' ? styles.statusCancelled : styles.statusActive;
  const buttonClass = turnos.estado === 'CANCELADO' ? styles.disabledButton : styles.activeButton;

  return (
    <div className={`${styles.card} ${cardClass}`}>
      <h3 className={styles.cardTitle}>
        {turnos.roomName || `ROOM ${turnos.salaId}`}
      </h3>
      <p className={styles.cardDetail}>Fecha: {turnos.fecha}</p>
      <p className={styles.cardDetail}>Hora: {turnos.horaInicio} hs</p>
      <p className={styles.cardDetail}>Usuario: {turnos.usuarioNombre || 'N/A'}</p>
      
      <span className={statusClass}>
        {turnos.estado}
      </span>
      
      <button 
        className={`${styles.cancelButton} ${buttonClass}`}
        disabled={turnos.estado === 'CANCELADO'}
      >
        CANCELAR
      </button>
    </div>
  );
}

export default AppointmentCard;
