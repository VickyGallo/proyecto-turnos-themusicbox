// front/src/components/LoginForm/LoginForm.jsx
import React, { useContext, useState } from 'react'; 
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { UserContext } from '../../context/UserContext'; 
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import styles from './LoginForm.module.css';

function LoginForm({ onSuccess }) { // onSuccess se usa para cerrar el modal
  const { setUser, fetchUserAppointments } = useContext(UserContext); 
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false); 
  const [apiMessage, setApiMessage] = useState(''); 
  const [isSuccess, setIsSuccess] = useState(null);

  const initialValues = {
    username: '', 
    password: '',
  };

  const validationSchema = Yup.object({
    username: Yup.string().required('El nombre de usuario es requerido.'),
    password: Yup.string().required('La contraseña es requerida.'),
  });

  const handleSubmit = async (values, { resetForm, setStatus }) => {
    setIsLoading(true);
    setApiMessage(''); 

    try {
      console.log('--- LOGIN REQUEST ---');
      console.log('Sending login request with:', values);

      const res = await axios.post('http://localhost:3000/users/login', {
        username: values.username, 
        password: values.password
      });

      console.log('Backend login response status:', res.status);
      console.log('Backend login response data:', res.data);
      console.log('---------------------');

      if (res.status === 200) {
        if (!res.data.user) {
          console.error('ERROR: Backend response missing user data:', res.data);
          setApiMessage('Respuesta de usuario inválida del servidor.');
          setIsSuccess(false);
          setIsLoading(false);
          return;
        }

        const userData = res.data.user;
        setUser(userData);
        
        if (userData.id) {
          await fetchUserAppointments(userData.id); 
        } else {
          console.warn('User ID missing from login response, cannot fetch appointments.');
        }

        resetForm();
        setApiMessage(res.data.message || 'Inicio de sesión exitoso!');
        setIsSuccess(true);
        
        setTimeout(() => {
          onSuccess?.(); 
          navigate('/mis-turnos'); 
        }, 1500);
      } else {
         setApiMessage(res.data.message || `Error inesperado: Código de estado ${res.status}`);
         setIsSuccess(false);
      }
    } catch (error) {
      console.error('Error en login (catch block):', error.response?.data || error.message || error);
      const errorMessage = error.response?.data?.message || 'Hubo un error al iniciar sesión. Inténtalo de nuevo.';
      setApiMessage(errorMessage);
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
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

            {apiMessage && ( 
              <div className={isSuccess ? styles.successMessage : styles.errorMessage}>
                {apiMessage}
              </div>
            )}

            <button type="submit" className={styles.button} disabled={isLoading}>
              {isLoading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </Form>
        )}
      </Formik>

      <p className={styles.registerLink}>
        ¿No tenés cuenta? <Link to="/register" onClick={onSuccess}>Registrate acá</Link> 
      </p>
    </div>
  );
}

export default LoginForm;
