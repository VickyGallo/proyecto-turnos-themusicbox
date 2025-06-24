/**
 * @param {object} formData .
 * @returns {object}
 */
export const validateRegisterForm = (formData) => {
  const errors = {}; 


  if (!formData.name) {
    errors.name = 'El nombre es requerido.';
  } else if (formData.name.length < 3) {
    errors.name = 'El nombre debe tener un mínimo de 3 caracteres.';
  } else {
    errors.name = ''; 
  }

 
  if (!formData.username) {
    errors.username = 'El nombre de usuario es requerido.'; 
  } else if (formData.username.length < 3) {
    errors.username = 'El nombre de usuario debe tener un mínimo de 3 caracteres.'; 
  } else {
    errors.username = '';
  }


  if (!formData.email) {
    errors.email = 'El email es requerido.';
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email = 'Formato de email inválido.';
  } else {
    errors.email = '';
  }


  if (!formData.birthdate) {
    errors.birthdate = 'La fecha de nacimiento es requerida.';
  } else {
    errors.birthdate = '';
  }


  if (!formData.nDni) {
    errors.nDni = 'El DNI es requerido.';
  } else if (!/^\d{7,8}$/.test(formData.nDni)) { // DNI de 7 u 8 dígitos
    errors.nDni = 'El DNI debe tener 7 u 8 dígitos numéricos.';
  } else {
    errors.nDni = '';
  }

 
  if (!formData.password) {
    errors.password = 'La contraseña es requerida.'; 
  } else if (formData.password.length < 6) {
    errors.password = 'La contraseña debe tener al menos 6 caracteres.'; 
  } else if (!/[A-Z]/.test(formData.password)) {
    errors.password = 'La contraseña debe contener al menos una mayúscula.';
  } else if (!/[0-9]/.test(formData.password)) {
    errors.password = 'La contraseña debe contener al menos un número.';
  } else {
    errors.password = '';
  }


  if (!formData.confirmPassword) {
    errors.confirmPassword = 'Debes confirmar la contraseña.';
  } else if (formData.confirmPassword !== formData.password) {
    errors.confirmPassword = 'Las contraseñas no coinciden.';
  } else {
    errors.confirmPassword = '';
  }

   return errors;
};
