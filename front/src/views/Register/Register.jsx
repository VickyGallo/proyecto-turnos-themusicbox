// front/src/views/Register/Register.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './Register.module.css'; // Importa el CSS Module
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();

  // Estado para los valores del formulario
  const [userData, setUserData] = useState({
    name: '',         // Nuevo campo
    username: '',
    email: '',
    birthdate: '',    // Nuevo campo (formato YYYY-MM-DD para input type="date")
    nDni: '',         // Nuevo campo
    password: '',
    confirmPassword: ''
  });

  // Estado para los errores de validación
  const [errors, setErrors] = useState({
    name: '',
    username: '',
    email: '',
    birthdate: '',
    nDni: '',
    password: '',
    confirmPassword: ''
  });

  // Estado para mensajes de la API (éxito/error de registro)
  const [apiMessage, setApiMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(null);

  // Estado para deshabilitar el botón de envío
  const [isFormValid, setIsFormValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Función de validación de los inputs
  const validate = (input) => {
    const newErrors = { ...errors };

    // Validación de name
    if (!input.name) {
      newErrors.name = 'El nombre es requerido.';
    } else {
      newErrors.name = '';
    }

    // Validación de username
    if (!input.username) {
      newErrors.username = 'El nombre de usuario es requerido.';
    } else {
      newErrors.username = '';
    }

    // Validación de email
    if (!input.email) {
      newErrors.email = 'El email es requerido.';
    } else if (!/\S+@\S+\.\S+/.test(input.email)) {
      newErrors.email = 'Formato de email inválido.';
    } else {
      newErrors.email = '';
    }

    // Validación de birthdate
    if (!input.birthdate) {
      newErrors.birthdate = 'La fecha de nacimiento es requerida.';
    } else {
      // Opcional: validación de formato de fecha o edad mínima
      newErrors.birthdate = '';
    }

    // Validación de nDni
    if (!input.nDni) {
      newErrors.nDni = 'El DNI es requerido.';
    } else if (!/^\d{7,8}$/.test(input.nDni)) { // DNI de 7 u 8 dígitos
      newErrors.nDni = 'El DNI debe tener 7 u 8 dígitos numéricos.';
    } else {
      newErrors.nDni = '';
    }

    // Validación de password
    if (!input.password) {
      newErrors.password = 'La contraseña es requerida.';
    } else if (input.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres.';
    } else if (!/[A-Z]/.test(input.password)) {
      newErrors.password = 'La contraseña debe contener al menos una mayúscula.';
    } else if (!/[0-9]/.test(input.password)) {
      newErrors.password = 'La contraseña debe contener al menos un número.';
    } else {
      newErrors.password = '';
    }

    // Validación de confirmPassword
    if (!input.confirmPassword) {
      newErrors.confirmPassword = 'Debes confirmar la contraseña.';
    } else if (input.confirmPassword !== input.password) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden.';
    } else {
      newErrors.confirmPassword = '';
    }

    setErrors(newErrors);
    // Retorna true si no hay errores en ningún campo Y si todos los campos están llenos
    const isValidNow = Object.values(newErrors).every(error => error === '');
    const allFieldsFilled = Object.values(input).every(field => field !== '');
    return isValidNow && allFieldsFilled;
  };

  // Efecto para re-validar el formulario cada vez que userData cambia
  useEffect(() => {
    // La validación se llama en el handleChange y en el submit,
    // este useEffect solo actualiza el estado isFormValid basado en el estado actual de errors y userData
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
    validate(newUserData); // Valida al instante
  };

  // Manejador del envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true); // Inicia estado de carga
    setApiMessage(''); // Limpia mensajes anteriores

    const isValid = validate(userData); // Valida antes de enviar

    if (isValid) {
      try {
        // Formatear birthdate a Date si es necesario para el backend
        const birthdateAsDate = new Date(userData.birthdate);

        // Envía todos los datos requeridos por IUserRegisterDTO
        const response = await axios.post('http://localhost:3000/users/register', {
          name: userData.name,
          username: userData.username,
          email: userData.email,
          birthdate: birthdateAsDate, // Envía como objeto Date
          nDni: Number(userData.nDni), // Asegúrate de enviar como número
          password: userData.password,
        });

        setIsSuccess(true);
        setApiMessage(response.data.message || 'Registro exitoso!');
        setUserData({ // Limpiar el formulario
          name: '', username: '', email: '', birthdate: '', nDni: '', password: '', confirmPassword: ''
        });
        setErrors({ // Limpiar errores
          name: '', username: '', email: '', birthdate: '', nDni: '', password: '', confirmPassword: ''
        });
      } catch (error) {
        setIsSuccess(false);
        setApiMessage(error.response?.data?.message || 'Error en el registro. Inténtalo de nuevo.');
        console.error('Error de registro:', error);
      } finally {
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
      setApiMessage('Por favor, completa y corrige todos los campos del formulario.');
      setIsSuccess(false);
    }
  };

  return (
    <div className={styles.registerContainer}>
      <h2 className={styles.title}>Registro de Usuario</h2>
      <form className={styles.registerForm} onSubmit={handleSubmit}>
        {/* Campo Name */}
        <div className={styles.formGroup}>
          <label htmlFor="name">Nombre:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={userData.name}
            onChange={handleChange}
            className={errors.name ? styles.inputError : ''}
          />
          {errors.name && <p className={styles.errorText}>{errors.name}</p>}
        </div>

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

        {/* Campo Email */}
        <div className={styles.formGroup}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={userData.email}
            onChange={handleChange}
            className={errors.email ? styles.inputError : ''}
          />
          {errors.email && <p className={styles.errorText}>{errors.email}</p>}
        </div>

        {/* Campo Birthdate */}
        <div className={styles.formGroup}>
          <label htmlFor="birthdate">Fecha de Nacimiento:</label>
          <input
            type="date" // Usar type="date" para un selector de fecha
            id="birthdate"
            name="birthdate"
            value={userData.birthdate}
            onChange={handleChange}
            className={errors.birthdate ? styles.inputError : ''}
          />
          {errors.birthdate && <p className={styles.errorText}>{errors.birthdate}</p>}
        </div>

        {/* Campo nDni */}
        <div className={styles.formGroup}>
          <label htmlFor="nDni">DNI:</label>
          <input
            type="number" // Usar type="number" para DNI
            id="nDni"
            name="nDni"
            value={userData.nDni}
            onChange={handleChange}
            className={errors.nDni ? styles.inputError : ''}
          />
          {errors.nDni && <p className={styles.errorText}>{errors.nDni}</p>}
        </div>

        {/* Campo Password */}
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

        {/* Campo Confirmar Contraseña */}
        <div className={styles.formGroup}>
          <label htmlFor="confirmPassword">Confirmar Contraseña:</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={userData.confirmPassword}
            onChange={handleChange}
            className={errors.confirmPassword ? styles.inputError : ''}
          />
          {errors.confirmPassword && <p className={styles.errorText}>{errors.confirmPassword}</p>}
        </div>

        {/* Mensaje de la API */}
        {apiMessage && (
          <p className={isSuccess ? styles.successMessage : styles.errorMessage}>
            {apiMessage}
          </p>
        )}

        {/* Botón de Registro */}
        <button
          type="submit"
          className={styles.submitButton}
          disabled={!isFormValid || isLoading}
        >
          {isLoading ? 'Registrando...' : 'Registrarse'}
        </button>
      </form>
    </div>
  );
}

export default Register;
