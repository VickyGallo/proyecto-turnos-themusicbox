import { Request, Response } from 'express';
import { 
    getAllAppointmentsService, 
    getAppointmentByIdService, 
    CreateAppointmentService,     
    cancelledAppointmentService   
} from '../services/appointmentService'; 
import { ICreateAppointmentDTO, IAppointmentResponseDTO } from '../dto/IAppointmentDTO';

export const getAllAppointments = async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId ? Number(req.query.userId) : null; 
    const appointments = await getAllAppointmentsService(userId);
    res.status(200).json(appointments);
  } catch (error: unknown) {
    console.error("Error en getAllAppointments:", error);
    res.status(500).json({
      message: error instanceof Error ? error.message : "Error desconocido al obtener turnos.",
    });
  }
};

export const getAppointmentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const appointmentEntity = await getAppointmentByIdService(Number(id)); 

    const appointmentResponse: IAppointmentResponseDTO = {
        id: appointmentEntity.id,
        date: appointmentEntity.date.toISOString().split('T')[0],
        time: appointmentEntity.time,
        status: appointmentEntity.status,
        description: appointmentEntity.description,
        user: appointmentEntity.user ? {
            id: appointmentEntity.user.id,
            name: appointmentEntity.user.name,
            username: appointmentEntity.user.username, 
            email: appointmentEntity.user.email,
            nDni: appointmentEntity.user.nDni, 
        } : undefined
    };

    res.status(200).json(appointmentResponse);
  } catch (error: unknown) {
    console.error("Error en getAppointmentById:", error);
    if (error instanceof Error && error.message === "Appointment not Found") {
      res.status(404).json({ message: error.message });
    } else {
      res.status(500).json({
        message: error instanceof Error ? error.message : "Error desconocido al obtener turno por ID.",
      });
    }
  }
};

export const scheduleAppointment = async (req: Request, res: Response) => {
  try {
    const { userId, date, time, description } = req.body as ICreateAppointmentDTO; 

    if (!userId || !date || !time || !description) {
        return res.status(400).json({ message: 'Todos los campos (userId, date, time, description) son requeridos para agendar un turno.' });
    }

    const newAppointment = await CreateAppointmentService({ userId, date, time, description }); 
    
    res.status(201).json({
        message: "Turno agendado exitosamente!",
        appointment: newAppointment
    });
  } catch (error: unknown) {
    console.error("Error en scheduleAppointment:", error);
    if (error instanceof Error && error.message.includes("User not found")) {
        res.status(404).json({ message: error.message });
    } else {
        res.status(500).json({
            message: error instanceof Error ? error.message : "Error desconocido al agendar turno.",
        });
    }
  }
};

// PUT /appointments/cancel
export const cancelAppointment = async (req: Request, res: Response) => {
  try {
    const { appointmentId, userId } = req.body; 
    if (!appointmentId || !userId) {
      return res.status(400).json({ message: 'El ID del turno y el ID del usuario son requeridos para cancelar.' });
    }
    
    const cancelledId = await cancelledAppointmentService(Number(appointmentId), Number(userId)); 
    
    res.status(200).json({
        message: `Turno ${cancelledId} cancelado exitosamente.`,
        appointmentId: cancelledId 
    });
  } catch (error: unknown) {
    console.error("Error en cancelAppointment:", error);
    if (error instanceof Error) {
        if (error.message.includes("not Found") || error.message.includes("ya estaba cancelado")) {
            res.status(404).json({ message: error.message }); 
        } else if (error.message.includes("No estás autorizado")) {
            res.status(403).json({ message: error.message }); 
        } else {
            res.status(500).json({ message: error.message });
        }
    } else {
        res.status(500).json({
            message: "Error desconocido al cancelar turno.",
        });
    }
  }
};
