import { z } from 'zod';

export const createGroupSchema = z.object({
  name: z.string().min(1, 'Название группы обязательно'),
});

export type CreateGroupInput = z.infer<typeof createGroupSchema>;
