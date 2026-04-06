export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const vehicles = await prisma.vehicle.findMany({
      include: {
        owner: true,
        jobCards: {
          orderBy: { createdAt: 'desc' },
          take: 1
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(vehicles);
  } catch (error: any) {
    console.error('FLEET FETCH ERROR:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
