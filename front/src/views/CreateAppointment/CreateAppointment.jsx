// front/src/views/CreateAppointment/CreateAppointment.jsx
import React, { useState, useContext } from 'react';
import axios from 'axios';
import { UserContext } from '../../context/UserContext';
import styles from './CreateAppointment.module.css';
import * as Yup from 'yup';
import { Formik, Form, Field, ErrorMessage } from 'formik';

function CreateAppointment() {
  const { user, fetchUserAppointments } = useContext(UserContext);

  const [isLoading, setIsLoading] = useState(false);

  const initialValues = {
    userId: user?.id || '',
    date: '',
    time: '',
    description: ''
  };

  const validationSchema = Yup.object().shape({
    date: Yup.date()
      .required('La fecha es requerida.')
      .test(
        'is-valid-schedule',
        'Fecha y horario no disponibles.', 
        function(value) {
          const { time } = this.parent; 

          if (!value || !time) {
            return true;
          }

          const selectedDate = new Date(value);

          const selectedDateOnly = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
          
          const today = new Date();
          const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
          const tomorrowOnly = new Date(todayOnly);
          tomorrowOnly.setDate(todayOnly.getDate() + 1); 

          const dayOfWeek = selectedDate.getDay(); 
          const [hours, minutes] = time.split(':').map(Number);
          const selectedTimeInMinutes = hours * 60 + minutes;

          if (selectedDateOnly < tomorrowOnly) {
            return this.createError({ message: 'Los turnos deben agendarse a partir del día siguiente.' });
          }

          if (dayOfWeek === 0) { 
            return this.createError({ message: 'Los domingos no se pueden agendar turnos.' });
          } else if (dayOfWeek >= 1 && dayOfWeek <= 5) { 
            const slot1Start = 9 * 60;
            const slot1End = 13 * 60;
            const slot2Start = 15 * 60;
            const slot2End = 22 * 60;

            const isValid = (selectedTimeInMinutes >= slot1Start && selectedTimeInMinutes <= slot1End) ||
                            (selectedTimeInMinutes >= slot2Start && selectedTimeInMinutes <= slot2End);

            return isValid || this.createError({ message: 'Lunes a Viernes: solo de 9 a 13 hs y de 15 a 22 hs.' });

          } else if (dayOfWeek === 6) {
            const slotStart = 9 * 60;
            const slotEnd = 13 * 60;

            const isValid = (selectedTimeInMinutes >= slotStart && selectedTimeInMinutes <= slotEnd);

            return isValid || this.createError({ message: 'Sábados: solo de 9 a 13 hs.' });
          }
          return true; 
        }
      )
      .nullable(),
    time: Yup.string().required('La hora es requerida.'),
    description: Yup.string().required('La descripción/sala es requerida.')
  });

  const handleSubmit = async (values, { resetForm, setStatus }) => {
    setIsLoading(true);
    setStatus(undefined); 

    if (!user || !user.id) {
      setStatus({ error: 'Debes iniciar sesión para agendar un turno.' });
      setIsLoading(false);
      return;
    }

    try {
      console.log('Enviando datos al backend:', {
        userId: user.id,
        date: values.date, 
        time: values.time,
        description: values.description
      });

      const response = await axios.post('http://localhost:3000/appointments/schedule', {
        userId: user.id,
        date: values.date, 
        time: values.time,
        description: values.description
      });

      setStatus({ success: response.data.message || 'Turno agendado exitosamente!' });

      setTimeout(async () => {
        await fetchUserAppointments(user.id); 
        resetForm({ values: initialValues });
      }, 500); 
      
    } catch (error) {
      setStatus({ error: error.response?.data?.message || 'Error al agendar el turno. Inténtalo de nuevo.' });
      console.error('Error al agendar turno:', error.response?.data || error.message || error);
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        setStatus(undefined); 
      }, 5000); 
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Agendar Nuevo Turno</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize={true}
      >
        {({ status, isValid, handleChange, handleBlur, setStatus: setFormikStatus }) => (
          <Form className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="date">Fecha:</label>
              <Field
                type="date"
                id="date"
                name="date"
                className={styles.input}
                onChange={(e) => {
                  handleChange(e);
                  setFormikStatus(undefined); 
                }}
                onBlur={handleBlur}
              />
              <ErrorMessage name="date" component="div" className={styles.error} />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="time">Hora:</label>
              <Field
                type="time"
                id="time"
                name="time"
                className={styles.input}
                onChange={(e) => {
                  handleChange(e);
                  setFormikStatus(undefined);
                }}
                onBlur={handleBlur}
              />
              <ErrorMessage name="time" component="div" className={styles.error} />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="description">Descripción / Sala:</label>
              <Field
                type="text"
                id="description"
                name="description"
                className={styles.input}
                placeholder="Ej: Sala Groove, Clase de canto"
                onChange={(e) => {
                  handleChange(e);
                  setFormikStatus(undefined);
                }}
                onBlur={handleBlur}
              />
              <ErrorMessage name="description" component="div" className={styles.error} />
            </div>
            {status && status.success && (
              <p className={styles.successMessage}>
                {status.success}
              </p>
            )}
            {status && status.error && (
              <p className={styles.errorMessage}>
                {status.error}
              </p>
            )}
            <button type="submit" className={styles.submitButton} disabled={!isValid || isLoading}>
              {isLoading ? 'Agendando...' : 'Agendar Turno'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default CreateAppointment;
