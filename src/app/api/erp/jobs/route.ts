export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const jobs = await prisma.jobCard.findMany({
      include: {
        vehicle: true,
        assignedLead: true,
        assignedTechs: true
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(jobs);
  } catch (error: any) {
    console.error('JOBS FETCH ERROR:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
