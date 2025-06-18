import { FindManyOptions } from "typeorm";
import { appointmentRepository } from "../config/data-source";
import { ICreateAppointmentDTO } from "../dto/IAppointmentDTO";
import { Appointment, AppointmentStatus } from "../entities/Appointments";
import { getUserByIdService } from "./usersService";

export const getAllAppointmentsService = async (userId: number | null = null): Promise<Appointment[]> => {
const options: FindManyOptions<Appointment> = {};

if(userId) {
    options.where = {
        user: {
            id: userId,
        },
    };
}

    const appointments: Appointment[] = await appointmentRepository.find(options);
    return appointments;
};

export const getAllAppointmentsByIdService = async (id: number): Promise<Appointment> => {
    const foundAppointment: Appointment | null = await appointmentRepository.findOne({

    })
    if (!foundAppointment) throw new Error ("Appointment not Found");
    return foundAppointment; 
};


export const CreateAppointmentService = async (appointmentDTO: ICreateAppointmentDTO): Promise<Appointment> => {
    const foundUser = await getUserByIdService(appointmentDTO.userId);
    
    const newAppointment: Appointment = appointmentRepository.create({
        date: appointmentDTO.date,
        status: AppointmentStatus.ACTIVE,
        time: appointmentDTO.time,
        user: foundUser,
    });
   const results : Appointment = await appointmentRepository.save(newAppointment);

    return results
};

export const cancelledAppointmentService = async (id: number): Promise<number> => {
const foundAppointment = await getAllAppointmentsByIdService(id);

if (foundAppointment.status == AppointmentStatus.CANCELLED) throw new Error ("El turno ya estaba cancelado");

foundAppointment.status = AppointmentStatus.CANCELLED;
const results = await appointmentRepository.save(foundAppointment);

return results.id;
}