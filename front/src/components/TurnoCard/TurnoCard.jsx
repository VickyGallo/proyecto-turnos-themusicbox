import styles from './TurnoCard.module.css';

function TurnoCard({ sala, fecha, horario, usuario }) {
  return (
    <div className={styles.card}>
      <h2>{sala}</h2>
      <p>Fecha: {fecha}</p>
      <p>Horario: {horario}</p>
      <p>Reservado por: {usuario}</p>
    </div>
  );
}

export default TurnoCard;
