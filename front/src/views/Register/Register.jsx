// front/src/views/Register/Register.jsx
import React from 'react';
import RegisterForm from './RegisterForm'; 
import styles from './Register.module.css'; 

function Register() {
  return (
    <div className={styles.registerPageContainer}>
      <RegisterForm />
    </div>
  );
}

export default Register;
