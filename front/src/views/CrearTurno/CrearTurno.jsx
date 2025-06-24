// front/src/views/CrearTurno/CrearTurno.jsx
import React, { useContext } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import axios from 'axios';
import { UserContext } from '../../context/UserContext';
import styles from './crearTurno.module.css'; 

const CrearTurno = () => {
  const navigate = useNavigate();
  const { user, userAppointments, setUserAppointments } = useContext(UserContext);

  if (!user) {
    navigate('/'); 
    return null;
  }

  const initialValues = {
    room: '',
    date: '',
    time: '',
  };

  const validationSchema = Yup.object({
    room: Yup.string().required('La sala es requerida.'),
    date: Yup.string().required('La fecha es requerida.'),
    time: Yup.string().required('La hora es requerida.'),
  });

  const handleSubmit = async (values, { resetForm, setStatus }) => {
    try {
      const appointmentData = {
        ...values,
        userId: user.id, 
        userName: user.username, 
        status: 'PENDIENTE', 
      };

      const response = await axios.post('http://localhost:3000/appointments/schedule', appointmentData);

      if (response.status === 201) {
        const newAppointment = response.data.appointment || { 
          ...appointmentData, 
          id: Date.now(), 
        }; 
        const updatedAppointments = [...userAppointments, newAppointment];
        setUserAppointments(updatedAppointments); 

        setStatus({ success: '¡Turno creado con éxito! Redirigiendo a Mis Turnos...' });
        resetForm();
        setTimeout(() => {
          navigate('/mis-turnos');
        }, 1500);
      }
    } catch (error) {
      console.error('Error al crear el turno:', error);
      setStatus({ error: error.response?.data?.message || 'Hubo un error al agendar el turno. Inténtalo de nuevo.' });
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Agendar un Turno</h2>

      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {({ status }) => (
          <Form className={styles.form}>
            <label htmlFor="room">Sala</label>
            <Field name="room" as="select" className={styles.input}>
              <option value="">Seleccionar Sala</option>
              <option value="Sala 1">Sala 1</option>
              <option value="Sala 2">Sala 2</option>
              <option value="Estudio">Estudio</option>
            </Field>
            <ErrorMessage name="room" component="div" className={styles.error} />

            <label htmlFor="date">Fecha</label>
            <Field name="date" type="date" className={styles.input} />
            <ErrorMessage name="date" component="div" className={styles.error} />

            <label htmlFor="time">Hora</label>
            <Field name="time" type="time" className={styles.input} />
            <ErrorMessage name="time" component="div" className={styles.error} />

            {status && status.success && <div className={styles.successMessage}>{status.success}</div>}
            {status && status.error && <div className={styles.errorMessage}>{status.error}</div>}

            <button type="submit" className={styles.submitButton}>Reservar Turno</button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CrearTurno;
