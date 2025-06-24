// front/src/views/MisTurnos/MisTurnos.jsx
import React, { useEffect, useState, useContext } from 'react';
import { UserContext } from '../../context/UserContext';
import { useNavigate } from 'react-router-dom';
import styles from './MisTurnos.module.css';
import AppointmentCard from '../../components/AppointmentCard/AppointmentCard';
import axios from 'axios';

function MisTurnos() {
  const navigate = useNavigate();
  const { user, userAppointments, setUserAppointments } = useContext(UserContext);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    setLoading(false);
  }, [user, navigate]); 

  const handleCancelAppointment = async (appointmentId) => {
    try {
      // Petición al backend para cancelar el turno
      const response = await axios.put('http://localhost:3000/appointments/cancel', { id: appointmentId });
      
      if (response.status === 200) {
        const updatedAppointments = userAppointments.map((appt) =>
          appt.id === appointmentId ? { ...appt, status: 'CANCELADO' } : appt
        );
        setUserAppointments(updatedAppointments);
        console.log(`Turno ${appointmentId} cancelado exitosamente.`);
      }
    } catch (cancelError) {
      console.error('Error al cancelar el turno:', cancelError);
      setError(cancelError.response?.data?.message || 'Error al cancelar el turno. Inténtalo de nuevo.');
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <h2 className={styles.title}>Mis Turnos</h2>
        <div className={styles.loadingMessage}>Cargando turnos...</div>
        <div className={styles.loadingWave}>
          <div className={styles.loadingBar}></div>
          <div className={styles.loadingBar}></div>
          <div className={styles.loadingBar}></div>
          <div className={styles.loadingBar}></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <h2 className={styles.title}>Mis Turnos</h2>
        <p className={styles.errorMessage}>{error}</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Mis Turnos</h2>

      {userAppointments.length === 0 ? (
        <p className={styles.noAppointmentsMessage}>Aún no tenés turnos agendados.</p>
      ) : (
        <div className={styles.appointmentsGrid}> {}
          {userAppointments.map((appt) => (
            <AppointmentCard 
              key={appt.id} 
              turno={appt} 
              onCancel={handleCancelAppointment} 
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MisTurnos;
