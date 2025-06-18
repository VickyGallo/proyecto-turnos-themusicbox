// type AppointmentStatus = "active" | 'cancelled'

import { AppointmentStatus } from "../interfaces/IAppointment";

// export enum AppointmentStatus {
//     ACTIVE = "active",
//     CANCELLED = "cancelled"
// }

export interface ICreateAppointmentDTO {
date: Date;
time: string;
userId: number;
// status: AppointmentStatus
}

// const newAppointment: IAppointment = {
//     status: AppointmentStatus.ACTIVE,
// }

