import { Router } from 'express';
import { getAllUsers, getUserById, login, register } from '../controllers/usersControllers';
import catchAsync from '../utils/catchAsync';

const usersRouter = Router();

// usersRouter.get('/', getAllUsers);

// usersRouter.get('/:id', getUserById);

// usersRouter.post('/register', register);

// usersRouter.post('/login', login);

usersRouter.get('/', catchAsync(getAllUsers));          
usersRouter.get('/:id', catchAsync(getUserById));       
usersRouter.post('/register', catchAsync(register));    
usersRouter.post('/login', catchAsync(login));

export default usersRouter;