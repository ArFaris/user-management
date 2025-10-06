import { prisma } from '../../lib/db';
import { CreateGroupInput } from './groups.schema';

export class GroupsService {
  static async getAllGroups() {
    return prisma.group.findMany({
      include: {
        users: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  static async createGroup(data: CreateGroupInput) {
    return prisma.group.create({
      data,
      include: {
        users: true,
      },
    });
  }
}
