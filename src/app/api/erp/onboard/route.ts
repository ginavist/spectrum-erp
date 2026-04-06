export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      fullName, phone, email, address, clientType, contacts,
      vin, make, model, year, engineConfig, mileage,
      primaryConcern, requestedServices, customQuote 
    } = body;

    // 1. VIN UNIQUENESS CHECK
    const existingVehicle = await prisma.vehicle.findUnique({
      where: { vin }
    });

    if (existingVehicle) {
      return NextResponse.json({ error: 'VIN ALREADY REGISTERED. PLEASE LOAD EXISTING PROFILE.' }, { status: 400 });
    }

    // 2. ATOMIC ONBOARDING (User -> Vehicle -> JobCard)
    const result = await prisma.$transaction(async (tx: any) => {
      // Find First by Email OR Phone
      let user = await tx.user.findFirst({
        where: {
          OR: [{ email }, { phone }]
        }
      });

      if (!user) {
        user = await tx.user.create({
          data: {
            email,
            name: fullName,
            phone,
            address,
            type: clientType,
            contacts,
            role: 'CUSTOMER'
          }
        });
      }

      // Create Vehicle
      const vehicle = await tx.vehicle.create({
        data: {
          vin,
          make,
          model,
          year: parseInt(year) || 2024,
          engineConfig,
          mileage: parseInt(mileage) || 0,
          ownerId: user.id
        }
      });

      // Create Job Card (Unassigned as per user choice)
      const jobCard = await tx.jobCard.create({
        data: {
          vehicleId: vehicle.vin,
          status: 'PENDING',
          primaryConcern,
          requestedServices,
          notes: customQuote ? `CUSTOM QUOTE: ${customQuote}` : undefined
        }
      });

      return { userId: user.id, vin: vehicle.vin, jobId: jobCard.id };
    });

    // 3. MOCK INVENTORY & WHATSAPP PULSE
    // Simulation: Check for GUD Filters
    const inventoryAlert = engineConfig.includes('V8') 
      ? 'LOW STOCK ALERT: GUD Z115 FILTERS FOR V8 ENGINES. REORDER REQUIRED.' 
      : null;

    console.log(`[DRIVE-SYNC] New Client Onboarded: ${fullName}`);
    console.log(`[WHATSAPP] Triggering Welcome message to ${phone}...`);

    return NextResponse.json({ 
      success: true, 
      jobId: result.jobId,
      alert: inventoryAlert,
      message: 'CLIENT ONBOARDED. WHATSAPP PULSE TRIGGERED.'
    });

  } catch (error: any) {
    console.error('ONBOARDING ERROR:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
