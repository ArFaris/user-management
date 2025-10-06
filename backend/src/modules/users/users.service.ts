import { prisma } from '../../lib/db';
import { CreateUserInput, UpdateUserInput } from './users.schema';

export class UsersService {
  static async getAllUsers() {
    return prisma.user.findMany({
      include: {
        group: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  static async createUser(data: CreateUserInput) {
    return prisma.user.create({
      data,
      include: {
        group: true,
      },
    });
  }

  static async updateUser(id: number, data: UpdateUserInput) {
    return prisma.user.update({
      where: { id },
      data,
      include: {
        group: true,
      },
    });
  }

  static async deleteUser(id: number) {
    return prisma.user.delete({
      where: { id },
    });
  }
}
