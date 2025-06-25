// front/src/Views/Home/Home.jsx
import React, { useState } from 'react';
import styles from './Home.module.css';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [modalImg, setModalImg] = useState(null);
  const navigate = useNavigate();

  const openModal = (src) => {
    setModalImg(src);
  };

  const closeModal = () => {
    setModalImg(null);
  };

  const handleLoginRegisterClick = () => {
    navigate('/login');
  };

  return (
    <div className={styles.homeContainer}>
      <section className={styles.storySection}>
        <div className={styles.storyContent}>
          <img
            src="/Logo Magenta.png" 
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

        <section className={`${styles.profileSection} ${styles.accentColor1}`}> 
        <h2 className={`${styles.profileTitle}`}>Mi Perfil</h2>
        <div className={styles.profileContent}>
          <p className={styles.profileDescription}>
            Accede a tus reservas, gestiona tus datos y explora más opciones.
          </p>
          <button
            className={styles.profileButton}
            onClick={handleLoginRegisterClick}
          >
            Iniciar Sesión / Registrarse
          </button>
        </div>
      </section>

      {modalImg && (
        <div className={styles.modal} onClick={closeModal}>
          <img src={modalImg} alt="Imagen ampliada" className={styles.modalImage} />
        </div>
      )}
    </div>
  );
}

export default Home;
