// back/src/dto/IUserDTO.ts
import { Appointment } from "../entities/Appointments";

export interface IUserResponseDTO {
    id: number;
    name: string;
    username: string; 
    email: string;
    birthdate: Date;
    nDni: number;
    appointments: Appointment[]; 
}

export interface IUserRegisterDTO {
    name: string;
    email: string;
    birthdate: Date;
    nDni: number;
    username: string;
    password: string;
}
