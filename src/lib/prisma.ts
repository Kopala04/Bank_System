// Prisma Client Singleton
// Prevents multiple instances in development hot reload

import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const prismaClientSingleton = () => {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });
};

type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>;

const globalPrisma = globalThis as unknown as {
  prisma?: PrismaClientSingleton;
};

export const prisma = globalPrisma.prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== 'production') {
  globalPrisma.prisma = prisma;
}

export default prisma;
