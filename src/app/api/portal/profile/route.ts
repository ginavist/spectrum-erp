export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    // Simulation: Fetching the 'Active' client (Mocking session for now)
    const user = await prisma.user.findFirst({
      where: {
        role: 'CUSTOMER'
      },
      include: {
        vehicles: {
          include: { 
            jobCards: { 
              include: { invoice: true },
              orderBy: { createdAt: 'desc' }
            } 
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    if (!user) {
      return NextResponse.json({ error: 'SESSION EXPIRED' }, { status: 401 });
    }

    // 1. EXTRACT ALL INVOICES ACROSS THE FLEET
    const allJobCards = user.vehicles.flatMap((v: any) => v.jobCards);
    const allInvoices = allJobCards
      .map((jc: any) => jc.invoice)
      .filter((inv: any): inv is NonNullable<typeof inv> => inv !== null);

    // 2. CALCULATE FINANCIAL METRICS
    const totalLifecycleSpend = allInvoices
      .filter((inv: any) => inv.status === 'PAID')
      .reduce((sum: number, inv: any) => sum + inv.amount, 0);

    const outstandingBalance = allInvoices
      .filter((inv: any) => inv.status === 'UNPAID')
      .reduce((sum: number, inv: any) => sum + inv.amount, 0);

    return NextResponse.json({
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      type: user.type,
      contacts: user.contacts,
      financials: {
        totalSpend: totalLifecycleSpend,
        outstanding: outstandingBalance,
        history: allJobCards.map((jc: any) => ({
          date: jc.createdAt,
          jobId: jc.id.slice(-4).toUpperCase(),
          vehicle: `${jc.vehicleId.slice(0, 4)}...`,
          service: jc.requestedServices.join(', ') || jc.primaryConcern,
          amount: jc.invoice?.amount || 0,
          status: jc.invoice?.status || 'PENDING'
        }))
      },
    vehicles: user.vehicles.map((v: any) => ({
      id: v.vin.slice(-5).toUpperCase(),
      vehicle: `${v.make} ${v.model}`,
      status: v.jobCards[0]?.status || 'IDLE',
      progress: v.jobCards[0]?.status === 'READY' ? 100 : (v.jobCards[0]?.status === 'IN_PROGRESS' ? 60 : 10),
      cost: v.jobCards[0]?.invoice?.amount ? `$${v.jobCards[0].invoice.amount}` : '$0.00'
    }))
    });

  } catch (error: any) {
    console.error('PORTAL PROFILE ERROR:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
