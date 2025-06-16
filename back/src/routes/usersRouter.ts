import { Router } from 'express';
import { getAllUsers, getUserBy, login, register } from '../controllers/usersControllers';

const usersRouter = Router();

usersRouter.get('/', getAllUsers);

usersRouter.get('/:id', getUserBy);

usersRouter.post('/register', register);

usersRouter.post('/login', login);

export default usersRouter;