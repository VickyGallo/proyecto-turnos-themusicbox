// front/src/Views/MisTurnos/MisTurnos.jsx
import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AppointmentCard from '../../components/AppointmentCard/AppointmentCard'; 
import styles from './MisTurnos.module.css'; 
import { UserContext } from '../../context/UserContext'; 
import { useNavigate } from 'react-router-dom';

function MisTurnos() {
  const { user, userAppointments, setUserAppointments, fetchUserAppointments } = useContext(UserContext);
  const navigate = useNavigate();

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login'); 
      setLoading(false);
    } else {
      fetchUserAppointments(user.id)
        .then(() => setLoading(false))
        .catch(() => setLoading(false));
    }
  }, [user, navigate, fetchUserAppointments]);

  const handleCancelAppointment = async (appointmentId) => {
    if (!user || !user.id) {
      setError('Debes estar logueado para cancelar turnos.');
      return;
    }
    try {
      const response = await axios.put(`http://localhost:3000/appointments/cancel`, {
        appointmentId: appointmentId,
        userId: user.id 
      });

      if (response.status === 200) {
        setUserAppointments(prevAppointments => 
          prevAppointments.map(app => 
            app.id === appointmentId ? { ...app, status: 'CANCELADO' } : app
          )
        );
        setError(null); 
      }
    } catch (err) {
      console.error('Error al cancelar turno:', err.response?.data || err.message);
      setError(err.response?.data?.message || 'Error al cancelar el turno.');
    }
  };

  return (
    <main className={styles.container}>
      <h2 className={styles.title}>Mis Turnos</h2>
      <div className={styles.appointmentsGrid}>
        {loading ? (
          <div className={styles.loadingMessage}>Cargando turnos...</div>
        ) : error ? (
          <h3 className={styles.errorMessage}>{error}</h3>
        ) : (
          userAppointments.length > 0 ? (
            userAppointments.map((turno) => (
              <AppointmentCard 
                key={turno.id} 
                turno={turno} 
                onCancel={handleCancelAppointment} 
              />
            ))
          ) : (
            <p className={styles.noAppointmentsMessage}>No tienes turnos agendados por el momento.</p>
          )
        )}
      </div>
    </main>
  );
}

export default MisTurnos;
