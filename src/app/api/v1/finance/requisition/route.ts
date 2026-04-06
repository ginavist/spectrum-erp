export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * IAS 2 COMPLIANT FIFO REQUISITION ENGINE
 * Calculates COGS by consuming the oldest inventory layers first.
 */
export async function POST(req: Request) {
  try {
    const { sku, quantity, jobId } = await req.json();

    if (!sku || !quantity || !jobId) {
      return NextResponse.json({ error: 'Missing Required Requisition Data' }, { status: 400 });
    }

    // 1. Fetch available cost layers (FIFO)
    const lots = await (prisma as any).inventoryLot.findMany({
      where: { sku, quantity: { gt: 0 } },
      orderBy: { purchaseDate: 'asc' },
    });

    const totalAvailable = lots.reduce((sum: number, lot: any) => sum + lot.quantity, 0);
    if (totalAvailable < quantity) {
      return NextResponse.json({ error: 'Insufficient Stock Layers for IFRS matching' }, { status: 400 });
    }

    let remainingToConsuming = quantity;
    let totalCogs = 0;
    const updates = [];

    for (const lot of lots) {
      if (remainingToConsuming <= 0) break;

      const consumption = Math.min(lot.quantity, remainingToConsuming);
      totalCogs += consumption * lot.unitCost;
      remainingToConsuming -= consumption;

      updates.push(
        (prisma as any).inventoryLot.update({
          where: { id: lot.id },
          data: { quantity: { decrement: consumption } },
        })
      );
    }

    // 2. Perform Transactional Ledger Posting (Double-Entry)
    // Debit: COGS (5000) | Credit: Inventory Asset (1400)
    const journalEntry = await (prisma as any).journalEntry.create({
      data: {
        description: `FIFO Requisition: ${quantity}x ${sku} for Job #${jobId}`,
        reference: jobId,
        source: 'INVENTORY_REQUISITION',
        lines: {
          create: [
            { 
              account: { connect: { code: '5000' } }, // COGS (Expense)
              debit: totalCogs, 
              credit: 0 
            },
            { 
              account: { connect: { code: '1400' } }, // Inventory (Asset)
              debit: 0, 
              credit: totalCogs 
            }
          ]
        }
      }
    });

    // 3. Execute updates atomically
    await prisma.$transaction([
      ...updates,
      prisma.inventory.update({
        where: { sku },
        data: { quantity: { decrement: quantity } },
      })
    ]);

    return NextResponse.json({
      success: true,
      cogs: totalCogs,
      journalEntryId: journalEntry.id,
      currency: 'USD',
      method: 'FIFO (IAS 2)'
    });

  } catch (error: any) {
    console.error('IFRS REQUISITION ERROR:', error);
    return NextResponse.json({ error: 'Financial Processing Failure' }, { status: 500 });
  }
}
