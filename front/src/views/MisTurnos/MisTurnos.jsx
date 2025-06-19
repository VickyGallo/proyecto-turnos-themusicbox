import { useState } from 'react';
import appointments from '../../helpers/myAppointments';
import TurnoCard from '../../components/TurnoCard/TurnoCard';

function MisTurnos() {
  const [turnos, setTurnos] = useState(appointments);

  return (
    <div>
      <h1 className="title">Mis Turnos</h1>
      {turnos.map((turno) => (
        <TurnoCard
          key={turno.id}
          sala={turno.sala}
          fecha={turno.fecha}
          horario={turno.horario}
          usuario={turno.usuario}
        />
      ))}
    </div>
  );
}

export default MisTurnos;
