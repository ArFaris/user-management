/// <reference types="node" />

import { prisma } from '../src/lib/db.js';
import fs from 'fs';
import path from 'path';

async function createBackup() {
  try {
    const users = await prisma.user.findMany({
      include: { group: true },
    });

    const groups = await prisma.group.findMany();

    const backupData = {
      timestamp: new Date().toISOString(),
      version: '1.0',
      users: users.map(user => ({
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        groupId: user.groupId,
        createdAt: user.createdAt.toISOString(),
        updatedAt: user.updatedAt.toISOString(),
        group: user.group
          ? {
              id: user.group.id,
              name: user.group.name,
              createdAt: user.group.createdAt.toISOString(),
              updatedAt: user.group.updatedAt.toISOString(),
            }
          : null,
      })),
      groups: groups.map(group => ({
        id: group.id,
        name: group.name,
        createdAt: group.createdAt.toISOString(),
        updatedAt: group.updatedAt.toISOString(),
      })),
    };

    const backupDir = './backups';
    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `backup-${timestamp}.json`;
    const filePath = path.join(backupDir, filename);

    fs.writeFileSync(filePath, JSON.stringify(backupData, null, 2));
    console.log(`Backup saved to: ${filePath}`);

    return filePath;
  } catch (error) {
    console.error('Backup failed:', error);
    throw error;
  }
}

createBackup()
  .then(filePath => {
    console.log(`Backup created: ${filePath}`);
    process.exit(0);
  })
  .catch(error => {
    console.error('Backup failed:', error);
    process.exit(1);
  });
