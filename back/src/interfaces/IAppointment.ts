// Turnos

// import { CANCELLED } from "dns";

export enum AppointmentStatus {
  ACTIVE = "active",
  PENDING = "pending",
  CANCELLED = "cancelled"
}


export interface IAppointment {
  id: number;
  date: Date;
  time: string;
  userId: number;   
  // durationHours: number;
status: AppointmentStatus
  // status: 'Pendiente' | 'Confirmado' | 'Cancelado'; 
};

export default IAppointment