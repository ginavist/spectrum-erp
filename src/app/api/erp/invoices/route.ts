export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const invoices = await prisma.invoice.findMany({
      include: {
        jobCard: {
          include: {
            vehicle: {
              include: { owner: true }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const totalRevenue = invoices
      .filter((inv: any) => inv.status === 'PAID')
      .reduce((sum: number, inv: any) => sum + inv.amount, 0);

    const dailyRevenue = invoices
      .filter((inv: any) => inv.status === 'PAID' && new Date(inv.createdAt) >= today)
      .reduce((sum: number, inv: any) => sum + inv.amount, 0);

    const monthlyRevenue = invoices
      .filter((inv: any) => inv.status === 'PAID' && new Date(inv.createdAt) >= firstOfMonth)
      .reduce((sum: number, inv: any) => sum + inv.amount, 0);

    const pendingRevenue = invoices
      .filter((inv: any) => inv.status !== 'PAID')
      .reduce((sum: number, inv: any) => sum + inv.amount, 0);

    return NextResponse.json({
      invoices,
      stats: {
        totalRevenue,
        dailyRevenue,
        monthlyRevenue,
        pendingRevenue
      }
    });
  } catch (error: any) {
    console.error('INVOICES FETCH ERROR:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
