import { Request, Response } from 'express';
import { GroupsService } from './groups.service';
import { createGroupSchema } from './groups.schema';

export class GroupsController {
  static async getGroups(req: Request, res: Response) {
    try {
      const groups = await GroupsService.getAllGroups();
      res.json(groups);
    } catch (error) {
      res.status(500).json({ error: 'Ошибка при получении групп' });
    }
  }

  static async createGroup(req: Request, res: Response) {
    try {
      const validatedData = createGroupSchema.parse(req.body);
      const group = await GroupsService.createGroup(validatedData);
      res.status(201).json(group);
    } catch (error) {
      res.status(400).json({ error: 'Ошибка валидации' });
    }
  }
}
