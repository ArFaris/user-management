import { Router } from 'express';
import { GroupsController } from './groups.controller';

export const groupsRouter = Router();

groupsRouter.get('/', GroupsController.getGroups);
groupsRouter.post('/', GroupsController.createGroup);
