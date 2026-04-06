import { PrismaClient } from "../generated/client";

const prismaClientSingleton = () => {
  return new PrismaClient();
};

declare global {
  var prisma: undefined | ReturnType<typeof prismaClientSingleton>;
}

// Truly lazy-load to prevent build-time instantiation crashes
const prisma = {
  get client() {
    if (!globalThis.prisma) {
      globalThis.prisma = prismaClientSingleton();
    }
    return globalThis.prisma;
  }
};

// Use proxy or direct export to maintain same API: import prisma from '@/lib/prisma'
const db = new Proxy({} as any, {
  get: (target, prop) => {
    // @ts-ignore
    return prisma.client[prop];
  }
});

export default db;
