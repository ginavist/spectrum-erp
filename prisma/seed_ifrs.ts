import { PrismaClient } from '@prisma/client';
import 'dotenv/config';

const prisma = new PrismaClient();

async function main() {
  console.log('--- SEEDING IFRS CHART OF ACCOUNTS (COA) ---');
  
  const accounts = [
    { code: '1000', name: 'CASH AT BANK (ECOCASH/USD)', type: 'ASSET' },
    { code: '1200', name: 'ACCOUNTS RECEIVABLE', type: 'ASSET' },
    { code: '1400', name: 'INVENTORY ASSET (GUD/SCHNEIDER)', type: 'ASSET' },
    { code: '1600', name: 'MACHINERY & EQUIPMENT (PPE)', type: 'ASSET' },
    { code: '1650', name: 'ACCUMULATED DEPRECIATION', type: 'ASSET' },
    { code: '2000', name: 'ACCOUNTS PAYABLE', type: 'LIABILITY' },
    { code: '2100', name: 'UNEARNED REVENUE (PREPAYMENTS)', type: 'LIABILITY' },
    { code: '3000', name: 'RETAINED EARNINGS', type: 'EQUITY' },
    { code: '4000', name: 'SERVICE REVENUE', type: 'REVENUE' },
    { code: '5000', name: 'COST OF GOODS SOLD (COGS)', type: 'EXPENSE' },
    { code: '6000', name: 'DEPRECIATION EXPENSE', type: 'EXPENSE' },
  ];

  for (const acc of accounts) {
    await (prisma as any).account.upsert({ where: { code: acc.code }, update: {}, create: acc });
  }

  console.log('--- SEEDING 30 SPECTRUM CLIENTS & FLEET ---');
  const lastNames = ['Mutasa', 'Mabengo', 'Chitova', 'Manyere', 'Ndlovu', 'Sibanda', 'Moyo', 'Gumbo', 'Chauke', 'Zhuwao'];
  const makes = ['Toyota', 'Ford', 'Isuzu', 'Nissan', 'Mercedes'];
  const models = ['Land Cruiser', 'Ranger', 'D-Max', 'Patrol', 'Actros'];

  for (let i = 0; i < 30; i++) {
    const name = `Client_${i} ${lastNames[i % 10]}`;
    const user = await (prisma as any).user.create({
      data: {
        email: `client${i}@spectrum-sim.co.zw`,
        name,
        type: i % 5 === 0 ? 'COMPANY' : 'INDIVIDUAL',
        vehicles: {
          create: {
            vin: `VIN-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
            make: makes[i % 5],
            model: models[i % 5],
            year: 2018 + (i % 6),
          }
        }
      },
      include: { vehicles: true }
    });

    if (i % 2 === 0) {
      await (prisma as any).jobCard.create({
        data: {
          vehicleId: (user as any).vehicles[0].vin,
          primaryConcern: i % 3 === 0 ? 'Routine Service' : 'Engine Diagnostics',
          status: i % 4 === 0 ? 'READY' : 'IN_PROGRESS',
          invoice: {
            create: {
              amount: 250 + (i * 15),
              status: i % 3 === 0 ? 'PAID' : 'UNPAID',
            }
          }
        }
      });
    }
  }

  console.log('--- INITIALIZING FIXED ASSETS (IAS 16) ---');
  await (prisma as any).fixedAsset.upsert({
    where: { id: 'HEAVY-LIFT-01' },
    update: {},
    create: {
      id: 'HEAVY-LIFT-01',
      name: 'HEAVY-DUTY HYDRAULIC LIFT (WILLOWVALE)',
      purchaseDate: new Date('2025-01-01'),
      purchasePrice: 12000,
      salvageValue: 2000,
      usefulLife: 5,
      depreciationMethod: 'STRAIGHT_LINE',
      bookValue: 12000,
    },
  });

  console.log('IFRS SEEDING COMPLETE. 30 CLIENTS CREATED.');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await (prisma as any).$disconnect(); });
