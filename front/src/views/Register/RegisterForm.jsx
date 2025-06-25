// front/src/components/RegisterForm/RegisterForm.jsx
import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import styles from './RegisterForm.module.css'; 

function RegisterForm() {
  const navigate = useNavigate();

  const initialValues = {
    name: '',
    username: '', 
    email: '',
    birthdate: '', 
    nDni: '',
    password: '',
    confirmPassword: '', 
  };

  const validationSchema = Yup.object({
    name: Yup.string().required('El nombre es requerido.').min(3, 'El nombre debe tener al menos 3 caracteres.'),
    username: Yup.string().required('El nombre de usuario es requerido.').min(3, 'El nombre de usuario debe tener al menos 3 caracteres.'),
    email: Yup.string().email('Formato de email inválido.').required('El email es requerido.'),
    birthdate: Yup.date()
      .required('La fecha de nacimiento es requerida.')
      .max(new Date(), 'La fecha de nacimiento no puede ser en el futuro.')
      .nullable(),
    nDni: Yup.string() // Mantenemos string para la regex, pero el input es type="number"
      .matches(/^\d{7,8}$/, 'El DNI debe tener 7 u 8 dígitos numéricos.')
      .required('El DNI es requerido.'),
    password: Yup.string()
      .min(6, 'La contraseña debe tener al menos 6 caracteres.')
      .matches(/[A-Z]/, 'La contraseña debe contener al menos una mayúscula.')
      .matches(/[0-9]/, 'La contraseña debe contener al menos un número.')
      .required('La contraseña es requerida.'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Las contraseñas deben coincidir.')
      .required('Debes confirmar la contraseña.'),
  });

  const handleSubmit = async (values, { resetForm, setStatus, setSubmitting }) => { // Añadimos setSubmitting
    try {
      setSubmitting(true); // Deshabilita el botón mientras se envía
      const birthdateToSend = values.birthdate ? new Date(values.birthdate).toISOString().split('T')[0] : null;

      const response = await axios.post('http://localhost:3000/users/register', {
        name: values.name,
        username: values.username, 
        email: values.email,
        birthdate: birthdateToSend, 
        nDni: Number(values.nDni), 
        password: values.password,
        confirmPassword: values.confirmPassword, 
      });

      if (response.status === 201) {
        setStatus({ success: response.data.message || '¡Usuario registrado con éxito! Redirigiendo a Login...' });
        resetForm();
        setTimeout(() => {
          navigate('/login');
        }, 1500);
      }
    } catch (error) {
      console.error('Error al registrar usuario:', error);
      setStatus({ error: error.response?.data?.message || 'Error al registrar. Verificá los datos o intentá de nuevo.' });
    } finally {
      setSubmitting(false); // Siempre rehabilita el botón
    }
  };

  return (
    <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
      {({ status, isValid, isSubmitting }) => ( // <-- Destructuramos 'isValid' e 'isSubmitting'
        <Form className={styles.form}>
          <h2 className={styles.title}>Registrarse</h2>

          <label htmlFor="name">Nombre</label>
          <Field name="name" type="text" className={styles.input} />
          <ErrorMessage name="name" component="div" className={styles.error} />

          <label htmlFor="username">Nombre de Usuario</label>
          <Field name="username" type="text" className={styles.input} />
          <ErrorMessage name="username" component="div" className={styles.error} />

          <label htmlFor="email">Email</label>
          <Field name="email" type="email" className={styles.input} />
          <ErrorMessage name="email" component="div" className={styles.error} />

          <label htmlFor="birthdate">Fecha de Nacimiento</label>
          <Field name="birthdate" type="date" className={styles.input} />
          <ErrorMessage name="birthdate" component="div" className={styles.error} />

          <label htmlFor="nDni">DNI</label>
          <Field name="nDni" type="number" className={styles.input} /> 
          <ErrorMessage name="nDni" component="div" className={styles.error} />

          <label htmlFor="password">Contraseña</label>
          <Field name="password" type="password" className={styles.input} />
          <ErrorMessage name="password" component="div" className={styles.error} />

          <label htmlFor="confirmPassword">Confirmar Contraseña</label>
          <Field name="confirmPassword" type="password" className={styles.input} />
          <ErrorMessage name="confirmPassword" component="div" className={styles.error} />

          {status && status.success && <div className={styles.successMessage}>{status.success}</div>}
          {status && status.error && <div className={styles.errorMessage}>{status.error}</div>}

          <button type="submit" className={styles.button} disabled={!isValid || isSubmitting}> {/* <-- Usamos !isValid e isSubmitting */}
            {isSubmitting ? 'Registrando...' : 'Registrarme'}
          </button>
        </Form>
      )}
    </Formik>
  );
}

export default RegisterForm;
