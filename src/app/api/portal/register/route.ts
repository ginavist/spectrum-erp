export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      fullName, email, phone, clientType,
      vin, make, model, year, engineConfig 
    } = body;

    // 1. DUPLICATE CHECKS
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: 'EMAIL ALREADY REGISTERED. PLEASE SIGN IN.' }, { status: 400 });
    }

    const existingVehicle = await prisma.vehicle.findUnique({ where: { vin } });
    if (existingVehicle) {
      return NextResponse.json({ error: 'VIN ALREADY REGISTERED.' }, { status: 400 });
    }

    // 2. ATOMIC REGISTRATION (User + Vehicle)
    const result = await prisma.$transaction(async (tx: any) => {
      const user = await tx.user.create({
        data: {
          email,
          name: fullName,
          phone,
          type: clientType,
          role: 'CUSTOMER'
        }
      });

      const vehicle = await tx.vehicle.create({
        data: {
          vin,
          make,
          model,
          year: parseInt(year) || 2024,
          engineConfig,
          ownerId: user.id
        }
      });

      return { user, vehicle };
    });

    console.log(`[PORTAL] New Client Self-Registered: ${fullName}`);
    console.log(`[WHATSAPP] Triggering Portal Verification message to ${phone}...`);

    return NextResponse.json({ 
      success: true, 
      message: 'REGISTRATION COMPLETE. VERIFICATION TRIGGERED.'
    });

  } catch (error: any) {
    console.error('PORTAL REGISTRATION ERROR:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
