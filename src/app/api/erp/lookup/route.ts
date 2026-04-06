export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q');

    if (!query) return NextResponse.json({ error: 'QUERY REQUIRED' }, { status: 400 });

    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: { contains: query, mode: 'insensitive' } },
          { phone: { contains: query } }
        ]
      },
      include: {
        vehicles: {
          orderBy: { lastServiceDate: 'desc' }
        },
        jobCards: {
          include: { invoice: true },
          take: 10,
          orderBy: { createdAt: 'desc' }
        }
      }
    });

    if (user) {
      // Real-time LTV calculation for VIP status highlighting
      const paidInvoices = user.jobCards
        .map((jc: any) => jc.invoice)
        .filter((inv: any) => inv && inv.status === 'PAID');
      
      const calculatedLTV = paidInvoices.reduce((sum: number, inv: any) => sum + (inv?.amount || 0), 0);

      return NextResponse.json({ 
        found: true, 
        user: { 
          ...user, 
          lifetimeValue: calculatedLTV 
        } 
      });
    } else {
      return NextResponse.json({ found: false });
    }

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
