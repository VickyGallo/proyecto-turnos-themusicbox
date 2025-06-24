// front/src/components/LoginForm/LoginForm.jsx
import React, { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { UserContext } from '../../context/UserContext'; 
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import styles from './LoginForm.module.css';

function LoginForm({ onSuccess }) {
  const { setUser, fetchUserAppointments } = useContext(UserContext); 
  const navigate = useNavigate();

  const initialValues = {
    username: '', 
    password: '',
  };

  const validationSchema = Yup.object({
    username: Yup.string().required('El nombre de usuario es requerido.'),
    password: Yup.string().required('La contraseña es requerida.'),
  });

  const handleSubmit = async (values, { resetForm, setStatus }) => {
    try {
      const res = await axios.post('http://localhost:3000/users/login', {
        username: values.username,
        password: values.password
      });

      if (res.status === 200) {
        const userData = res.data.user;
        setUser(userData); 
        
        await fetchUserAppointments(userData.id); 

        resetForm();
        setStatus({ success: res.data.message || 'Inicio de sesión exitoso!' });
        
        setTimeout(() => {
          onSuccess?.();
          navigate('/perfil');
        }, 1500);
      }
    } catch (error) {
      console.error('Error en login:', error);
      setStatus({ error: error.response?.data?.message || 'Credenciales inválidas. Inténtalo de nuevo.' });
    }
  };

  return (
    <div className={styles.container}>
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {({ status }) => (
          <Form className={styles.form}>
            <h2 className={styles.title}>Iniciar Sesión</h2>

            <label htmlFor="username">Nombre de Usuario</label>
            <Field name="username" type="text" className={styles.input} />
            <ErrorMessage name="username" component="div" className={styles.error} />

            <label htmlFor="password">Contraseña</label>
            <Field name="password" type="password" className={styles.input} />
            <ErrorMessage name="password" component="div" className={styles.error} />

            {status && status.success && <div className={styles.successMessage}>{status.success}</div>}
            {status && status.error && <div className={styles.errorMessage}>{status.error}</div>}

            <button type="submit" className={styles.button}>Ingresar</button>
          </Form>
        )}
      </Formik>

      <p className={styles.registerLink}>
        ¿No tenés cuenta? <Link to="/register">Registrate acá</Link>
      </p>
    </div>
  );
}

export default LoginForm;
