// front/src/components/AppointmentCard/AppointmentCard.jsx
import React from 'react';
import styles from './AppointmentCard.module.css'; 

function AppointmentCard({ turno, onCancel }) {
  const isCancelled = turno.status === 'CANCELADO';
  const cardClass = isCancelled ? styles.cancelledCard : styles.activeCard;
  const statusClass = isCancelled ? styles.statusCancelled : styles.statusActive;
  const buttonClass = isCancelled ? styles.disabledButton : styles.activeButton;

  let formattedDate = 'N/A';
  if (turno.date) {

      const parts = turno.date.split('-');
      const year = parseInt(parts[0]);
      const month = parseInt(parts[1]) - 1;
      const day = parseInt(parts[2]);

      const displayDate = new Date(year, month, day); 
      formattedDate = displayDate.toLocaleDateString('es-AR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });
  }

  const handleCancelClick = () => {
    if (onCancel && turno.status !== 'CANCELADO') {
      onCancel(turno.id);
    }
  };

  return (
    <div className={`${styles.card} ${cardClass}`}>
      <h3 className={styles.cardTitle}>
        {turno.description || `Turno ID: ${turno.id}`}
      </h3>
      <p className={styles.cardDetail}>Fecha: {formattedDate}</p>
      <p className={styles.cardDetail}>Hora: {turno.time} hs</p>
      {turno.user && <p className={styles.cardDetail}>Usuario: {turno.user.name || 'N/A'}</p>} 

      <span className={statusClass}>
        {turno.status}
      </span>

      <button 
        className={`${styles.cancelButton} ${buttonClass}`}
        onClick={handleCancelClick} 
        disabled={isCancelled}
      >
        {isCancelled ? 'CANCELADO' : 'CANCELAR'}
      </button>
    </div>
  );
}

export default AppointmentCard;