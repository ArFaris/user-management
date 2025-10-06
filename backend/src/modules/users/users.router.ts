import { Router } from 'express';
import { UsersController } from './users.controller';

export const usersRouter = Router();

usersRouter.get('/', UsersController.getUsers);
usersRouter.post('/', UsersController.createUser);
usersRouter.put('/:id', UsersController.updateUser);
usersRouter.delete('/:id', UsersController.deleteUser);
