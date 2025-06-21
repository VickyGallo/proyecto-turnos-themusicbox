import { useEffect, useState } from 'react';
import axios from 'axios';
import AppointmentCard from '../../components/AppointmentCard/AppointmentCard';
import styles from './MisTurnos.module.css';

function MisTurnos() {
  const [turnos, setTurnos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3000/appointments')
      .then((res) => {
        setTurnos(res.data);
        setError(null);
      })
      .catch((err) => {
        console.error('Error al traer los turnos:', err);
        setError('Error al traer los turnos');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main className={styles.container}>
      <h2>Mis Turnos</h2>
      <div className={styles.myAppointments}>
        {loading ? (
          <div>Cargando...</div>
        ) : error ? (
          <h3>{error}</h3>
        ) : (
          turnos.map((turno) => (
            <AppointmentCard key={turno.id} turnos={turno} />
          ))
        )}
      </div>
    </main>
  );
}

export default MisTurnos;
