// front/src/Views/Home/Home.jsx
import React, { useState, useEffect } from 'react';
import styles from './Home.module.css';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [modalImg, setModalImg] = useState(null);
  const [userAppointments, setUserAppointments] = useState([]);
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

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    const allAppointments = JSON.parse(localStorage.getItem('appointments'));

    if (user && Array.isArray(allAppointments)) {
      const filtered = allAppointments.filter(
        (appt) => appt.userId === user.id
      );
      setUserAppointments(filtered);
    }
  }, []);

  return (
    <div className={styles.homeContainer}>
      {/* Story */}
      <section className={styles.storySection}>
        <div className={styles.storyContent}>
          <img src="/Logo Magenta.png" alt="The Music Box Icon" className={styles.storyLogo} />
          <div className={styles.storyText}>
            <h2 className={styles.storyTitle}>The Box Story</h2>
            <p className={styles.storyParagraph}>
              Somos The Music Box, tu espacio definitivo para la creatividad musical. Desde salas de ensayo equipadas con la última tecnología hasta acogedores espacios para relajarte y conectar. Nuestra misión es potenciar tu talento y ofrecerte el ambiente perfecto para ensayar, grabar y crear. ¡Bienvenido a tu segundo hogar musical!
            </p>
          </div>
        </div>
      </section>

      {/* Work Section */}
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

      {/* Relax Section */}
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

      {/* Appointments Preview */}
      <section className={styles.appointmentsPreviewSection}>
        <h2 className={styles.appointmentsPreviewTitle}>Mis Turnos (Próximos)</h2>

        {userAppointments.length === 0 ? (
          <p className={styles.noAppointments}>No tenés turnos agendados todavía.</p>
        ) : (
          <div className={styles.appointmentsGrid}>
            {userAppointments.map((appt) => (
              <div
                key={appt.id}
                className={`${styles.appointmentCard} ${
                  appt.status === 'CANCELADO'
                    ? styles.cancelledCard
                    : styles.activeCard
                }`}
              >
                <h3 className={styles.cardTitle}>{appt.room}</h3>
                <p className={styles.cardDetail}>Fecha: {appt.date}</p>
                <p className={styles.cardDetail}>Hora: {appt.time}</p>
                <p className={styles.cardDetail}>Usuario: {appt.userName}</p>
                <span
                  className={
                    appt.status === 'CANCELADO'
                      ? styles.statusCancelled
                      : styles.statusActive
                  }
                >
                  {appt.status}
                </span>
                <button
                  className={`${styles.cancelButton} ${
                    appt.status === 'CANCELADO'
                      ? styles.disabledButton
                      : styles.activeButton
                  }`}
                  disabled
                >
                  CANCELAR
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Modal */}
      {modalImg && (
        <div className={styles.modal} onClick={closeModal}>
          <img src={modalImg} alt="Imagen ampliada" className={styles.modalImage} />
        </div>
      )}
    </div>
  );
}

export default Home;
