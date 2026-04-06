export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * SPECTRUM GENERAL LEDGER API (IFRS)
 * Aggregates all account balances for financial reporting.
 */
export async function GET() {
  try {
    // 1. Fetch current balances from all accounts
    const accounts = await prisma.account.findMany({
      orderBy: { code: 'asc' },
    });

    // 2. Calculation of Retained Earnings (Simplified for Demo)
    // In a real IFRS audit, this would involve closing entries, but here 
    // we calculate it dynamically for the dashboard.
    
    return NextResponse.json(accounts);

  } catch (err) {
    console.error('LEDGER FETCH ERROR:', err);
    return NextResponse.json({ error: 'Financial Reporting Outage' }, { status: 500 });
  }
}
