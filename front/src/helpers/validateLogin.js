/**
 * @param {object} formData 
 * @returns {object} 
 */
export const validateLoginForm = (formData) => {
  const errors = {};


  if (!formData.username) {
    errors.username = 'El nombre de usuario es requerido.';
  } else {
    errors.username = '';
  }


  if (!formData.password) {
    errors.password = 'La contraseña es requerida.';
  } else {
    errors.password = '';
  }

  return errors;
};
