import { Request, Response } from 'express';
import { cancelledAppointmentService, CreateAppointmentService, getAllAppointmentsByIdService, getAllAppointmentsService } from '../services/appointmentService';
import { Appointment } from '../entities/Appointments';

export const getAllAppointments = async (_req: Request, res: Response) => {
try {
const appointment: Appointment[] = await getAllAppointmentsService();
res.status(200).json(appointment);
} catch (error:unknown) {
    res.status(500).json({
        message: error instanceof Error ? error.message : "Unknown Error",
    })
};
  // res.status(200).send('Obtener el listado de todos los turnos de todos los usuarios');
};

export const getAppointmentByID = async (req: Request, res: Response) => {
try {
const {id} = req.params;
        const appointment: Appointment = await getAllAppointmentsByIdService(Number(id)); 
res.status(200).json(appointment);
} catch (error:unknown) {
    res.status(500).json({
        message: error instanceof Error ? error.message : "Unknown Error",
    })
};
  // res.status(200).send('Obtener el detalle de un turno específico');
};

export const scheduleAppointment = async (req: Request, res: Response) => {
try {
    const appointment: Appointment = await CreateAppointmentService(req.body); 
    res.status(200).json(appointment);
} catch (error:unknown) {
    res.status(500).json({
        message: error instanceof Error ? error.message : "Unknown Error",
    })
};

  // res.status(201).send('Agendar un nuevo turno');
};

export const cancelAppointment = async (req: Request, res: Response) => {
try {
const {id} = req.params;
        const appointmentId: number = await cancelledAppointmentService(Number(id)); 
res.status(200).json(appointmentId);
} catch (error:unknown) {
    res.status(500).json({
        message: error instanceof Error ? error.message : "Unknown Error",
    })
};

  // res.status(200).send('Cambiar el estatus de un turno a “cancelled"');
};


