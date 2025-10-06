/// <reference types="node" />

import { prisma } from '../src/lib/db.js';
import fs from 'fs';
import path from 'path';

async function restoreBackup(backupFilePath?: string) {
  try {
    let filePath = backupFilePath;

    if (!filePath) {
      const backupDir = './backups';

      if (!fs.existsSync(backupDir)) {
        throw new Error(`Backup directory '${backupDir}' not found`);
      }

      const files = fs
        .readdirSync(backupDir)
        .filter(file => file.startsWith('backup-') && file.endsWith('.json'))
        .sort()
        .reverse();

      if (files.length === 0) {
        throw new Error('No backup files found in backups directory');
      }

      filePath = path.join(backupDir, files[0]);
    }

    if (!fs.existsSync(filePath)) {
      throw new Error(`Backup file not found: ${filePath}`);
    }

    const backupFileContent = fs.readFileSync(filePath, 'utf8');
    const backupData = JSON.parse(backupFileContent);

    await prisma.user.deleteMany({});
    await prisma.group.deleteMany({});

    for (const groupData of backupData.groups) {
      await prisma.group.create({
        data: {
          id: groupData.id,
          name: groupData.name,
          createdAt: new Date(groupData.createdAt),
          updatedAt: new Date(groupData.updatedAt),
        },
      });
    }

    for (const userData of backupData.users) {
      await prisma.user.create({
        data: {
          id: userData.id,
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
          groupId: userData.groupId,
          createdAt: new Date(userData.createdAt),
          updatedAt: new Date(userData.updatedAt),
        },
      });
    }

    console.log(`Restored ${backupData.users.length} users and ${backupData.groups.length} groups`);
    return {
      users: backupData.users.length,
      groups: backupData.groups.length,
      timestamp: backupData.timestamp,
    };
  } catch (error) {
    console.error('Restore failed:', error);
    throw error;
  }
}

const backupFilePath = process.argv[2];

restoreBackup(backupFilePath)
  .then(result => {
    console.log(`Restore completed: ${result.users} users and ${result.groups} groups`);
    process.exit(0);
  })
  .catch(error => {
    console.error('Restore failed:', error);
    process.exit(1);
  });
