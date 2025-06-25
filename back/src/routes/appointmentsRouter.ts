// back/src/routes/appointmentsRouter.ts
import { Router } from 'express';
import { 
    getAllAppointments, 
    getAppointmentById, 
    scheduleAppointment, 
    cancelAppointment 
} from '../controllers/appointmentsControllers'; 
import catchAsync from '../utils/catchAsync'; 

const appointmentsRouter = Router();

appointmentsRouter.get('/', catchAsync(getAllAppointments));             
appointmentsRouter.get('/:id', catchAsync(getAppointmentById));          
appointmentsRouter.post('/schedule', catchAsync(scheduleAppointment));   
appointmentsRouter.put('/cancel', catchAsync(cancelAppointment));        

export default appointmentsRouter;
