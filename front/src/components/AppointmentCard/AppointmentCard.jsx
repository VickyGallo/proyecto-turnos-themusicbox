// front/src/components/AppointmentCard/AppointmentCard.jsx
import React from 'react';
import styles from './AppointmentCard.module.css'; 


function AppointmentCard({ turno, onCancel }) {
  const isCancelled = turno.status === 'CANCELADO';
  const cardClass = isCancelled ? styles.cancelledCard : styles.activeCard;
  const statusClass = isCancelled ? styles.statusCancelled : styles.statusActive;
  const buttonClass = isCancelled ? styles.disabledButton : styles.activeButton;

  const formattedDate = turno.date ? new Date(turno.date).toLocaleDateString('es-AR') : 'N/A';

  return (
    <div className={`${styles.card} ${cardClass}`}>
      <h3 className={styles.cardTitle}>
        {turno.room || `Sala ${turno.id}`} {}
      </h3>
      <p className={styles.cardDetail}>Fecha: {formattedDate}</p>
      <p className={styles.cardDetail}>Hora: {turno.time} hs</p>
      <p className={styles.cardDetail}>Usuario: {turno.userName || 'N/A'}</p> {}
      
      <span className={statusClass}>
        {turno.status}
      </span>
      
      <button 
        className={`${styles.cancelButton} ${buttonClass}`}
        onClick={() => onCancel(turno.id)} 
        disabled={isCancelled}
      >
        CANCELAR
      </button>
    </div>
  );
}

export default AppointmentCard;
