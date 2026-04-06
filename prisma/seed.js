const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const prisma = new PrismaClient();

async function main() {
  console.log('--- SEEDING AUTHENTICATED TEST USERS ---');
  
  const commonPassword = 'spectrum123';

  const testUsers = [
    {
      email: 'everight@spectrum.co.zw',
      name: 'Eng. Everight Manyere',
      role: 'LEAD_ENGINEER',
      password: commonPassword
    },
    {
      email: 'atipaishe@spectrum.co.zw',
      name: 'Tech. Atipaishe',
      role: 'TECHNICIAN',
      password: commonPassword
    },
    {
      email: 'desk@spectrum.co.zw',
      name: 'Front Desk Admin',
      role: 'FRONT_DESK',
      password: commonPassword
    },
    {
      email: 'customer@spectrum.co.zw',
      name: 'Standard Client',
      role: 'CUSTOMER',
      password: commonPassword
    }
  ];

  for (const user of testUsers) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: { password: user.password, role: user.role },
      create: {
        email: user.email,
        name: user.name,
        role: user.role,
        password: user.password
      }
    });
    console.log(`User Ready: ${user.email} | Role: ${user.role}`);
  }

  // Seed 30 Clients for bulk testing
  console.log('--- SEEDING 30 BULK TEST CLIENTS ---');
  for (let i = 0; i < 30; i++) {
    const email = `test_client_${i}@spectrum-sim.co.zw`;
    await prisma.user.upsert({
      where: { email },
      update: { password: commonPassword },
      create: {
        email,
        name: `Testing Client ${i}`,
        password: commonPassword,
        role: 'CUSTOMER'
      }
    });
  }

  console.log('AUTHENTICATED TEST USERS SEEDED. USE "spectrum123" FOR ALL.');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
