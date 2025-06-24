import { Router } from 'express';
import { cancelAppointment, getAllAppointments, getAppointmentById, scheduleAppointment } from '../controllers/appointmentsControllers';
import catchAsync from '../utils/catchAsync';

const appoitmentsRouter = Router();

// appoitmentsRouter.get('/', getAllAppointments);

// appoitmentsRouter.get('/:id', getAppointmentByID);

// appoitmentsRouter.post('/schedule', scheduleAppointment);

// appoitmentsRouter.put('/cancel/:id', cancelAppointment);

appoitmentsRouter.get('/', catchAsync(getAllAppointments));            

appoitmentsRouter.get('/:id', catchAsync(getAppointmentById));          

appoitmentsRouter.post('/schedule', catchAsync(scheduleAppointment));   

appoitmentsRouter.put('/cancel', catchAsync(cancelAppointment));

export default appoitmentsRouter;
