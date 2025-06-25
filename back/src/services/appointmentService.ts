// back/src/services/appointmentService.ts
import { FindManyOptions } from "typeorm";
import { appointmentRepository, userRepository } from "../config/data-source"; 
import { ICreateAppointmentDTO, IAppointmentResponseDTO } from "../dto/IAppointmentDTO";
import { Appointment, AppointmentStatus } from "../entities/Appointments"; 
import { getUserByIdService } from "./usersService"; 

export const getAllAppointmentsService = async (userId: number | null = null): Promise<IAppointmentResponseDTO[]> => {
    const options: FindManyOptions<Appointment> = {
        relations: ['user'], 
        order: {
            date: "ASC", 
            time: "ASC"  
        }
    };

    if (userId) {
        options.where = {
            user: {
                id: userId,
            },
        };
    }

    const appointments: Appointment[] = await appointmentRepository.find(options);
    
    return appointments.map(appt => {
        const appointmentDate = (appt.date instanceof Date) ? appt.date : new Date(appt.date);

        return {
            id: appt.id,
            date: appointmentDate.toISOString().split('T')[0], 
            time: appt.time,
            status: appt.status,
            description: appt.description,
            user: appt.user ? { 
                id: appt.user.id,
                name: appt.user.name,
                username: appt.user.username,
                email: appt.user.email,
                nDni: appt.user.nDni,
            } : undefined 
        };
    });
};

export const getAppointmentByIdService = async (id: number): Promise<Appointment> => {
    const foundAppointment: Appointment | null = await appointmentRepository.findOne({
        where: { id },
        relations: ['user'] 
    });

    if (!foundAppointment) {
        throw new Error("Appointment not Found");
    }

    return foundAppointment; 
};

export const CreateAppointmentService = async (appointmentDTO: ICreateAppointmentDTO): Promise<IAppointmentResponseDTO> => {
    const foundUser = await getUserByIdService(appointmentDTO.userId);

    console.log('Backend - appointmentDTO.date (string recibido del frontend):', appointmentDTO.date);

    const [year, month, day] = appointmentDTO.date.split('-').map(Number);
    const dateAsDateObject = new Date(year, month - 1, day); 

    console.log('Backend - dateAsDateObject (antes de guardar, en zona horaria local):', dateAsDateObject.toISOString());

    const newAppointment: Appointment = appointmentRepository.create({
        date: dateAsDateObject, 
        time: appointmentDTO.time,
        status: AppointmentStatus.ACTIVE,
        description: appointmentDTO.description,
        user: foundUser, 
    });
    
    const savedAppointment = await appointmentRepository.save(newAppointment);

    console.log('Backend - savedAppointment.date (recuperado de la DB, en su zona horaria):', savedAppointment.date.toISOString());

    const savedAppointmentDate = (savedAppointment.date instanceof Date) ? savedAppointment.date : new Date(savedAppointment.date);

    console.log('Backend - Fecha retornada al frontend (formato YYYY-MM-DD):', savedAppointmentDate.toISOString().split('T')[0]);

    return {
        id: savedAppointment.id,
        date: savedAppointmentDate.toISOString().split('T')[0], 
        time: savedAppointment.time,
        status: savedAppointment.status,
        description: savedAppointment.description,
        user: { 
            id: foundUser.id,
            name: foundUser.name,
            username: foundUser.username,
            email: foundUser.email,
            nDni: foundUser.nDni,
        }
    };
};

export const cancelledAppointmentService = async (appointmentId: number, userId: number): Promise<number> => {
    const foundAppointment = await getAppointmentByIdService(appointmentId); 

    if (!foundAppointment.user || foundAppointment.user.id !== userId) {
        throw new Error("No estás autorizado para cancelar este turno.");
    }

    if (foundAppointment.status === AppointmentStatus.CANCELLED) {
        throw new Error("El turno ya estaba cancelado.");
    }

    foundAppointment.status = AppointmentStatus.CANCELLED; 
    
    const results: Appointment = await appointmentRepository.save(foundAppointment);
    
    return results.id; 
};
