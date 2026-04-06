export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const employees = await prisma.employee.findMany({
      include: {
        ledJobs: { where: { status: { not: 'CLOSED' } } },
        assignedJobs: { where: { status: { not: 'CLOSED' } } }
      },
      orderBy: { name: 'asc' }
    });

    return NextResponse.json(employees.map((emp: any) => ({
      id: emp.id,
      name: emp.name,
      role: emp.role,
      email: emp.email,
      activeJobs: emp.ledJobs.length + emp.assignedJobs.length,
      status: emp.ledJobs.length > 0 ? 'ON_DUTY' : 'AVAILABLE'
    })));
  } catch (error: any) {
    console.error('EMPLOYEES FETCH ERROR:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
