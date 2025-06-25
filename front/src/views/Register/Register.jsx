// front/src/views/Register/Register.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './Register.module.css'; 
import { useNavigate } from 'react-router-dom';
import { validateRegisterForm } from '../../helpers/validateRegister'; 

function Register() {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    name: '',         
    username: '',
    email: '',
    birthdate: '',    
    nDni: '',         
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({}); 
  const [apiMessage, setApiMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(null);
  const [isFormValid, setIsFormValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const newErrors = validateRegisterForm(userData);
    setErrors(newErrors);

    const hasNoErrors = Object.keys(newErrors).every(key => newErrors[key] === '');
  
    setIsFormValid(hasNoErrors); 
  }, [userData]); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setApiMessage('');

    const validationErrors = validateRegisterForm(userData);
    setErrors(validationErrors); 
    const hasNoErrorsAfterSubmit = Object.keys(validationErrors).every(key => validationErrors[key] === '');

    if (hasNoErrorsAfterSubmit) { 
      try {
        const birthdateAsDate = new Date(userData.birthdate);
        
        const response = await axios.post('http://localhost:3000/users/register', {
          name: userData.name,
          username: userData.username,
          email: userData.email,
          birthdate: birthdateAsDate.toISOString().split('T')[0], 
          nDni: Number(userData.nDni),
          password: userData.password,
        });

        setIsSuccess(true);
        setApiMessage(response.data.message || 'Registro exitoso!');
        
        setUserData({ 
          name: '', username: '', email: '', birthdate: '', nDni: '', password: '', confirmPassword: ''
        });
        setErrors({}); 

        setTimeout(() => {
          navigate('/login'); 
        }, 2000);

      } catch (error) {
        setIsSuccess(false);
        setApiMessage(error.response?.data?.message || 'Error en el registro. Inténtalo de nuevo.');
        console.error('Error de registro (catch block):', error.response?.data || error.message || error); 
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
        <div className={styles.formGroup}>
          <label htmlFor="name">Nombre:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={userData.name}
            onChange={handleChange}
            className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
            autoComplete="name" 
          />
          {errors.name && <p className={styles.errorText}>{errors.name}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="username">Nombre de Usuario:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={userData.username}
            onChange={handleChange}
            className={`${styles.input} ${errors.username ? styles.inputError : ''}`}
            autoComplete="username" 
          />
          {errors.username && <p className={styles.errorText}>{errors.username}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={userData.email}
            onChange={handleChange}
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            autoComplete="email" 
          />
          {errors.email && <p className={styles.errorText}>{errors.email}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="birthdate">Fecha de Nacimiento:</label>
          <input
            type="date" 
            id="birthdate"
            name="birthdate"
            value={userData.birthdate}
            onChange={handleChange}
            className={`${styles.input} ${errors.birthdate ? styles.inputError : ''}`}
            autoComplete="bday" 
          />
          {errors.birthdate && <p className={styles.errorText}>{errors.birthdate}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="nDni">DNI:</label>
          <input
            type="number" 
            id="nDni"
            name="nDni"
            value={userData.nDni}
            onChange={handleChange}
            className={`${styles.input} ${errors.nDni ? styles.inputError : ''}`}
            autoComplete="off" 
          />
          {errors.nDni && <p className={styles.errorText}>{errors.nDni}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={userData.password}
            onChange={handleChange}
            className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
            autoComplete="new-password" 
          />
          {errors.password && <p className={styles.errorText}>{errors.password}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="confirmPassword">Confirmar Contraseña:</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={userData.confirmPassword}
            onChange={handleChange}
            className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ''}`}
            autoComplete="new-password" 
          />
          {errors.confirmPassword && <p className={styles.errorText}>{errors.confirmPassword}</p>}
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
          {isLoading ? 'Registrando...' : 'Registrarse'}
        </button>
      </form>
    </div>
  );
}

export default Register;
