// front/src/Views/Home/Home.jsx
import React, { useState } from 'react';
import styles from './Home.module.css'; // Importa el archivo CSS Module
import { useNavigate } from 'react-router-dom'; // Importa useNavigate para la navegación programática

function Home() {
  const [modalImg, setModalImg] = useState(null);
  const navigate = useNavigate(); // Inicializa el hook useNavigate

  const openModal = (src) => {
    setModalImg(src);
  };

  const closeModal = () => {
    setModalImg(null);
  };

  // Función para manejar el clic en el botón "Iniciar Sesión / Registrarse"
  const handleLoginRegisterClick = () => {
    navigate('/login'); // Redirige a la página de login
  };

  return (
    <div className={styles.homeContainer}>
      {/* The Box Story Section */}
      <section className={styles.storySection}>
        <div className={styles.storyContent}>
          <img
            src="/Logo Magenta.png" // O el logo que prefieras para esta sección
            alt="The Music Box Icon"
            className={styles.storyLogo}
          />
          <div className={styles.storyText}>
            <h2 className={styles.storyTitle}>The Box Story</h2>
            <p className={styles.storyParagraph}>
              Somos The Music Box, tu espacio definitivo para la creatividad musical. Desde salas de ensayo equipadas con la última tecnología hasta acogedores espacios para relajarte y conectar. Nuestra misión es potenciar tu talento y ofrecerte el ambiente perfecto para ensayar, grabar y crear. ¡Bienvenido a tu segundo hogar musical!
            </p>
          </div>
        </div>
      </section>

      {/* The Work Box Section (Salas de Ensayo) */}
      <section className={styles.workSection}>
        <h2 className={styles.workTitle}>The Work Box</h2>
        <div className={styles.galleryGrid}>
          <div className={styles.galleryItem} onClick={() => openModal("/img/foto 1.jpg")}>
            <img src="/img/foto 1.jpg" alt="Estudio" className={styles.galleryImage} />
            <div className={styles.galleryOverlay}><p>ESTUDIO</p></div>
          </div>
          <div className={styles.galleryItem} onClick={() => openModal("/img/Sala ensayo 1.jpg")}>
            <img src="/img/Sala ensayo 1.jpg" alt="Sala de ensayo 1" className={styles.galleryImage} />
            <div className={styles.galleryOverlay}><p>SALA 1</p></div>
          </div>
          <div className={styles.galleryItem} onClick={() => openModal("/img/Sala ensayo 2.jpg")}>
            <img src="/img/Sala ensayo 2.jpg" alt="Sala de ensayo 2" className={styles.galleryImage} />
            <div className={styles.galleryOverlay}><p>SALA 2</p></div>
          </div>
          </div>
      </section>

      {/* The Relax Box Section */}
      <section className={styles.relaxSection}>
        <h2 className={styles.relaxTitle}>The Relax Box</h2>
        <div className={styles.galleryGridHalf}>
          <div className={styles.galleryItem} onClick={() => openModal("/img/coffe break.jpg")}>
            <img src="/img/coffe break.jpg" alt="Cocina / Break" className={styles.galleryImage} />
            <div className={styles.galleryOverlay}><p>COFFEE BREAK</p></div>
          </div>
          <div className={styles.galleryItem} onClick={() => openModal("/img/Patio.jpg")}>
            <img src="/img/Patio.jpg" alt="Patio exterior" className={styles.galleryImage} />
            <div className={styles.galleryOverlay}><p>PATIO RELAX</p></div>
          </div>
        </div>
      </section>

      {/* Mis Turnos Preview Section - Estática como en tu diseño */}
      <section className={styles.appointmentsPreviewSection}>
        <h2 className={styles.appointmentsPreviewTitle}>Mis Turnos (Próximos)</h2>
        <div className={styles.appointmentsGrid}>
          {/* Ejemplo de Tarjeta de Turno 1 - Activo */}
          <div className={`${styles.appointmentCard} ${styles.activeCard}`}>
            <h3 className={styles.cardTitle}>ROOM 1</h3>
            <p className={styles.cardDetail}>Fecha: 21/06/2025</p>
            <p className={styles.cardDetail}>Hora: 18:00 hs</p>
            <p className={styles.cardDetail}>Usuario: Maria Gomez</p>
            <span className={styles.statusActive}>ACTIVO</span>
            <button className={`${styles.cancelButton} ${styles.activeButton}`}>CANCELAR</button>
          </div>
          {/* Ejemplo de Tarjeta de Turno 2 - Activo */}
          <div className={`${styles.appointmentCard} ${styles.activeCard}`}>
            <h3 className={styles.cardTitle}>ROOM 1</h3>
            <p className={styles.cardDetail}>Fecha: 22/06/2025</p>
            <p className={styles.cardDetail}>Hora: 20:00 hs</p>
            <p className={styles.cardDetail}>Usuario: Vicky Gallo</p>
            <span className={styles.statusActive}>ACTIVO</span>
            <button className={`${styles.cancelButton} ${styles.activeButton}`}>CANCELAR</button>
          </div>
          {/* Ejemplo de Tarjeta de Turno 3 - Cancelado */}
          <div className={`${styles.appointmentCard} ${styles.cancelledCard}`}>
            <h3 className={styles.cardTitle}>SALA DE GRABACION</h3>
            <p className={styles.cardDetail}>Fecha: 23/06/2025</p>
            <p className={styles.cardDetail}>Hora: 16:30 hs</p>
            <p className={styles.cardDetail}>Usuario: Jose Perez</p>
            <span className={styles.statusCancelled}>CANCELADO</span>
            <button className={`${styles.cancelButton} ${styles.disabledButton}`} disabled>CANCELAR</button>
          </div>
        </div>
      </section>

      {/* Nueva Sección para Acceso a Login/Registro */}
      <section className={`${styles.profileSection} ${styles.accentColor1}`}> {/* Usamos accentColor1 para esta sección */}
        <h2 className={`${styles.profileTitle}`}>Mi Perfil</h2>
        <div className={styles.profileContent}>
          <p className={styles.profileDescription}>
            Accede a tus reservas, gestiona tus datos y explora más opciones.
          </p>
          <button
            className={styles.profileButton} // Usamos una nueva clase para este botón
            onClick={handleLoginRegisterClick}
          >
            Iniciar Sesión / Registrarse
          </button>
        </div>
      </section>


      {/* Modal - Reutiliza tu lógica existente pero con clases CSS Modules */}
      {modalImg && (
        <div className={styles.modal} onClick={closeModal}>
          <img src={modalImg} alt="Imagen ampliada" className={styles.modalImage} />
        </div>
      )}
    </div>
  );
}

export default Home;
