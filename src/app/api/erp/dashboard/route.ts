export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    // 1. CONSOLIDATED DATABASE FETCH (Single Transaction)
    // Using a transaction ensures a consistent snapshot of the workshop state.
    const [jobs, lowStockItems, inventoryAlertsCount] = await prisma.$transaction([
      prisma.jobCard.findMany({
        where: { status: { not: 'CLOSED' } },
        include: { vehicle: true, assignedLead: true },
        orderBy: { updatedAt: 'desc' }
      }),
      prisma.inventory.findMany({
        where: { quantity: { lte: 10 } }, // Optimization: Hard threshold or logic check
        take: 2
      }),
      prisma.inventory.count({
        where: { quantity: { lte: 10 } }
      })
    ]);

    // 2. CALCULATE KPI STATS
    const activeJobsCount = jobs.filter((j: any) => ['IN_PROGRESS', 'TESTING'].includes(j.status)).length;
    const pendingQuotesCount = jobs.filter((j: any) => j.status === 'PENDING').length;
    
    const inventoryLabels = lowStockItems.length > 0 
      ? `Low Stock: ${lowStockItems.map((i: any) => `${i.brand} ${i.name}`).join(', ')}`
      : 'All Stock Levels Normal.';

    return NextResponse.json({
      jobs: jobs.map((j: any) => ({
        id: j.id.slice(-4).toUpperCase(), // Professional short ID
        vehicle: `${j.vehicle.make} ${j.vehicle.model}`,
        service: j.requestedServices.join(', ') || j.primaryConcern,
        tech: j.assignedLead?.name || 'UNASSIGNED',
        status: j.status
      })),
      stats: {
        activeJobs: activeJobsCount,
        pendingQuotes: pendingQuotesCount,
        inventoryAlerts: inventoryAlertsCount,
        inventoryLabel: inventoryLabels
      }
    });

  } catch (error: any) {
    console.error('DASHBOARD DATA ERROR:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
