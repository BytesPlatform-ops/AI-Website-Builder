/**
 * Prisma Client - Simple SQLite setup
 */

import { PrismaClient } from '@prisma/client';

// Global declaration for development hot-reload
declare global {
  var prisma: PrismaClient | undefined;
}

// Create single instance
export const prisma = globalThis.prisma || new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
});

// Prevent multiple instances during hot-reload
if (process.env.NODE_ENV !== 'production') {
  globalThis.prisma = prisma;
}

export default prisma;

