import { Request, Response } from 'express';
import { UsersService } from './users.service';
import { createUserSchema, updateUserSchema } from './users.schema';

export class UsersController {
  static async getUsers(req: Request, res: Response) {
    try {
      const users = await UsersService.getAllUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при получении пользователей' });
    }
  }

  static async createUser(req: Request, res: Response) {
    try {
      const validatedData = createUserSchema.parse(req.body);
      const user = await UsersService.createUser(validatedData);
      res.status(201).json(user);
    } catch (error) {
      res.status(400).json({ error: 'Ошибка валидации' });
    }
  }

  static async updateUser(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const validatedData = updateUserSchema.parse(req.body);
      const user = await UsersService.updateUser(id, validatedData);
      res.json(user);
    } catch (error) {
      res.status(400).json({ error: 'Ошибка валидации' });
    }
  }

  static async deleteUser(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      await UsersService.deleteUser(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при удалении пользователя' });
    }
  }
}
