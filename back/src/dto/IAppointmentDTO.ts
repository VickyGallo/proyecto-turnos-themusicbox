// back/src/dto/IAppointmentDTO.ts
export interface ICreateAppointmentDTO {
    userId: number;
    date: string;
    time: string;
    description: string;
}

export interface IAppointmentResponseDTO {
    id: number;
    date: string; 
    time: string;
    status: string;
    description: string;
    user?: {
      id: number;
      username: string;
      email: string;
      name: string;
      nDni: number; 
    }
}
