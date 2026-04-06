import { PrismaClient } from "../generated/client";

const prismaClientSingleton = () => {
  const url = process.env.DATABASE_URL;
  if (!url || url.trim() === "") {
    console.error("❌ ERROR: DATABASE_URL is not defined in the environment. Prisma initialization failed.");
    // We return a dummy client or throw a better error.
    // For now, we'll try initializing with the available string to see if Prisma handles it better,
    // or we throw a custom error that the UI can catch.
    throw new Error("DATABASE_URL_MISSING: Environment variable DATABASE_URL must be defined.");
  }
  
  // We explicitly pass the URL to ensure Prisma doesn't fail with "Empty Options" 
  // if the environment variable hasn't fully loaded during the initial construct.
  return new PrismaClient({
    datasourceUrl: url,
  } as any);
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
