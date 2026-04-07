import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { clientId, coordinates, accuracy_meters, timestamp } = body;

    if (!coordinates || !coordinates.lat || !coordinates.lng) {
      return NextResponse.json({ error: 'Invalid coordinates' }, { status: 400 });
    }

    // 1. Create a high-priority Job Card in Prisma
    const newJob = await prisma.jobCard.create({
      data: {
        customerId: clientId || null,
        // We need a vehicle ID, but for anonymous SOS or unknown vehicles, 
        // we use a placeholder or handle it later. For now, assuming vehicleId is provided or optional.
        // In a real scenario, we'd lookup the client's default vehicle.
        vehicleId: body.vehicleId || 'UNKNOWN', 
        status: 'EMERGENCY_RECOVERY',
        isEmergency: true,
        locationLat: coordinates.lat,
        locationLng: coordinates.lng,
        locationAccuracy: accuracy_meters,
        primaryConcern: 'EMERGENCY SOS: Breakdown Recovery Required',
        createdAt: timestamp ? new Date(timestamp) : new Date(),
      }
    });

    // 2. IFRS Accrual: Log initial estimated recovery fee (IFRS 15)
    // Debit: Accounts Receivable (1200), Credit: Service Revenue (4000)
    await prisma.journalEntry.create({
      data: {
        reference: `SOS-${newJob.id}`,
        description: `Accrued Emergency Towing Fee - Job ${newJob.id}`,
        source: 'SOS_TRIGGER',
        lines: {
          create: [
            {
              account: { connect: { code: '1200' } },
              debit: 50.00,
            },
            {
              account: { connect: { code: '4000' } },
              credit: 50.00,
            }
          ]
        }
      }
    });

    return NextResponse.json({ 
      success: true, 
      trackingId: newJob.id,
      message: 'RESCUE INITIATED: Spectrum team dispatched.' 
    }, { status: 201 });

  } catch (err: any) {
    console.error('SOS_DISPATCH_FAILURE:', err);
    return NextResponse.json({ 
      error: 'System failure during SOS dispatch.',
      details: err.message
    }, { status: 500 });
  }
}
