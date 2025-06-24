// back/src/controllers/appointmentsController.ts
import { Request, Response } from 'express';

export const getAllAppointments = async (req: Request, res: Response) => {
  try {
    res.status(200).json([]); 
  } catch (error: unknown) {
    console.error("Error en getAllAppointments:", error);
    res.status(500).json({ message: "Error al obtener turnos." });
  }
};


export const getAppointmentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    res.status(200).json({ id: Number(id), message: `Detalle del turno con ID: ${id}` }); 
  } catch (error: unknown) {
    console.error("Error en getAppointmentById:", error);
    res.status(404).json({ message: "Turno no encontrado." });
  }
};

export const scheduleAppointment = async (req: Request, res: Response) => {
  try {
    const { userId, room, date, time } = req.body; 
    if (!userId || !room || !date || !time) {
      return res.status(400).json({ message: "Faltan datos para agendar el turno." });
    }

    res.status(201).json({ message: "Turno agendado exitosamente (mock)!", appointment: { id: Date.now(), userId, room, date, time, status: 'PENDIENTE' } });
  } catch (error: unknown) {
    console.error("Error en scheduleAppointment:", error);
    res.status(500).json({ message: "Error al agendar el turno." });
  }
};

export const cancelAppointment = async (req: Request, res: Response) => {
  try {
    const { id } = req.body; 
    if (!id) {
      return res.status(400).json({ message: "ID de turno es requerido para cancelar." });
    }
    
    res.status(200).json({ message: `Turno ${id} cancelado exitosamente (mock)!` });
  } catch (error: unknown) {
    console.error("Error en cancelAppointment:", error);
    res.status(404).json({ message: "Turno no encontrado o no se pudo cancelar." });
  }
};
