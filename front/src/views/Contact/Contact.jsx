// front/src/Views/Contact/Contact.jsx
import React from 'react';
import styles from './Contact.module.css'; // Importa el archivo CSS Module

function Contact() {
  return (
    <div className={styles.contactContainer}>
      <h2 className={styles.title}>Contáctanos</h2>
      
      <section className={styles.contactInfoSection}>
        <p className={styles.paragraph}>Estamos aquí para responder a tus preguntas y ayudarte con tus reservas.</p>
        <p className={styles.detail}>Email: themusicbox@email.com</p>
        <p className={styles.detail}>Teléfono: +54 9 11 8765 4321</p>
        <p className={styles.detail}>Síguenos en Instagram: @TheMusicBox_BA</p>
      </section>
    </div>
  );
}

export default Contact;
