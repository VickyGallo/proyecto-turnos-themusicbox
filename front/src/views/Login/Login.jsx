// front/src/views/Login/Login.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './Login.module.css'; // Importa el CSS Module
import { useNavigate, Link } from 'react-router-dom'; // Importa Link para el enlace

function Login() {
  const navigate = useNavigate();

  // Estado para los valores del formulario
  const [userData, setUserData] = useState({
    username: '',
    password: ''
  });

  // Estado para los errores de validación
  const [errors, setErrors] = useState({
    username: '',
    password: ''
  });

  // Estado para mensajes de la API (éxito/error de login)
  const [apiMessage, setApiMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(null);

  // Estado para deshabilitar el botón de envío
  const [isFormValid, setIsFormValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Función de validación de los inputs
  const validate = (input) => {
    const newErrors = { ...errors };

    // Validación de username
    if (!input.username) {
      newErrors.username = 'El nombre de usuario es requerido.';
    } else {
      newErrors.username = '';
    }

    // Validación de password
    if (!input.password) {
      newErrors.password = 'La contraseña es requerida.';
    } else {
      newErrors.password = '';
    }

    setErrors(newErrors);
    const isValidNow = Object.values(newErrors).every(error => error === '');
    const allFieldsFilled = Object.values(input).every(field => field !== '');
    return isValidNow && allFieldsFilled;
  };

  // Efecto para re-validar el formulario cada vez que userData cambia
  useEffect(() => {
    const allFieldsFilled = Object.values(userData).every(field => field !== '');
    const noErrors = Object.values(errors).every(error => error === '');
    setIsFormValid(allFieldsFilled && noErrors);
  }, [userData, errors]);

  // Manejador de cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    const newUserData = {
      ...userData,
      [name]: value,
    };
    setUserData(newUserData);
    validate(newUserData);
  };

  // Manejador del envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setApiMessage('');

    const isValid = validate(userData);

    if (isValid) {
      try {
        const response = await axios.post('http://localhost:3000/users/login', {
          username: userData.username,
          password: userData.password
        });

        setIsSuccess(true);
        setApiMessage(response.data.message || 'Login exitoso!');
        
        if (response.data.user) {
          localStorage.setItem('user', JSON.stringify(response.data.user));
          console.log('Usuario guardado en Local Storage:', response.data.user);
        }

        setUserData({
          username: '', password: ''
        });
        setErrors({
          username: '', password: ''
        });

        // Opcional: redirigir a Home o a Mis Turnos después de login exitoso
        // navigate('/mis-turnos'); 

      } catch (error) {
        setIsSuccess(false);
        setApiMessage(error.response?.data?.message || 'Error en el login. Credenciales inválidas o error del servidor.');
        console.error('Error de login:', error);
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
        {/* Campo Username */}
        <div className={styles.formGroup}>
          <label htmlFor="username">Nombre de Usuario:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={userData.username}
            onChange={handleChange}
            className={errors.username ? styles.inputError : ''}
          />
          {errors.username && <p className={styles.errorText}>{errors.username}</p>}
        </div>

        {/* Campo Contraseña */}
        <div className={styles.formGroup}>
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={userData.password}
            onChange={handleChange}
            className={errors.password ? styles.inputError : ''}
          />
          {errors.password && <p className={styles.errorText}>{errors.password}</p>}
        </div>

        {/* Mensaje de la API */}
        {apiMessage && (
          <p className={isSuccess ? styles.successMessage : styles.errorMessage}>
            {apiMessage}
          </p>
        )}

        {/* Botón de Login */}
        <button
          type="submit"
          className={styles.submitButton}
          disabled={!isFormValid || isLoading}
        >
          {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
        </button>

        {/* Enlace para ir a la página de registro */}
        <p className={styles.registerLinkContainer}>
          ¿No tienes una cuenta? <Link to="/register" className={styles.registerLink}>Regístrate aquí</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
