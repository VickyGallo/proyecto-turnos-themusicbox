// front/src/views/Login/Login.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './Login.module.css';
import { useNavigate, Link } from 'react-router-dom';
import { validateLoginForm } from '../../helpers/validateLogin'; 
import { UserContext } from '../../context/UserContext'; 
import { useContext } from 'react'; 

function Login() {
  const navigate = useNavigate();
  const { setUser, fetchUserAppointments } = useContext(UserContext); 

  const [userData, setUserData] = useState({
    username: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  
  const [apiMessage, setApiMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(null);

  const [isFormValid, setIsFormValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const newErrors = validateLoginForm(userData);
    setErrors(newErrors);

    const hasNoErrors = Object.keys(newErrors).every(key => newErrors[key] === ''); 
    setIsFormValid(hasNoErrors);

  }, [userData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newUserData = {
      ...userData,
      [name]: value,
    };
    setUserData(newUserData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setApiMessage('');

    const validationErrors = validateLoginForm(userData);
    setErrors(validationErrors);

    const hasNoErrorsAfterSubmit = Object.keys(validationErrors).every(key => validationErrors[key] === '');

    if (hasNoErrorsAfterSubmit) {
      try {
        const response = await axios.post('http://localhost:3000/users/login', {
          username: userData.username, 
          password: userData.password
        });

        setIsSuccess(true);
        setApiMessage(response.data.message || 'Login exitoso!');
        
        if (response.data.user) {
          setUser(response.data.user); 
          localStorage.setItem('user', JSON.stringify(response.data.user)); 
          console.log('Usuario guardado en Local Storage y Contexto:', response.data.user);
          
          if (response.data.user.id) {
            await fetchUserAppointments(response.data.user.id);
          } else {
            console.warn('User ID missing from login response, cannot fetch appointments.');
          }
        }

        setUserData({
          username: '', password: ''
        });
        setErrors({}); 

        setTimeout(() => {
          navigate('/mis-turnos'); 
        }, 1500);

      } catch (error) {
        setIsSuccess(false);
        setApiMessage(error.response?.data?.message || 'Error en el login. Credenciales inválidas o error del servidor.');
        console.error('Error de login (catch block):', error.response?.data || error.message || error);
      } finally {
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
      setApiMessage('Por favor, ingresa tu nombre de usuario y contraseña.');
      setIsSuccess(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <h2 className={styles.title}>Iniciar Sesión</h2>
      <form className={styles.loginForm} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="username">Nombre de Usuario:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={userData.username}
            onChange={handleChange}
            className={`${errors.username ? styles.inputError : ''} ${styles.input}`}
            autoComplete="username" 
          />
          {errors.username && <p className={styles.errorText}>{errors.username}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={userData.password}
            onChange={handleChange}
            className={`${errors.password ? styles.inputError : ''} ${styles.input}`}
            autoComplete="current-password" 
          />
          {errors.password && <p className={styles.errorText}>{errors.password}</p>}
        </div>

        {apiMessage && (
          <p className={isSuccess ? styles.successMessage : styles.errorMessage}>
            {apiMessage}
          </p>
        )}

        <button
          type="submit"
          className={styles.submitButton}
          disabled={!isFormValid || isLoading}
        >
          {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
        </button>

        <p className={styles.registerLinkContainer}>
          ¿No tienes una cuenta? <Link to="/register" className={styles.registerLink}>Regístrate aquí</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
