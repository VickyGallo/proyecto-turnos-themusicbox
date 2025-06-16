import { Router } from 'express';
import { cancelAppointment, getAllAppointments, getAppointmentByID, scheduleAppointment } from '../controllers/appointmentsControllers';

const appoitmentsRouter = Router();

appoitmentsRouter.get('/', getAllAppointments);

appoitmentsRouter.get('/:id', getAppointmentByID);

appoitmentsRouter.post('/schedule', scheduleAppointment);

appoitmentsRouter.put('/cancel/:id', cancelAppointment);

export default appoitmentsRouter;
