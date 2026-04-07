import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { galleryId, platforms, caption, watermark } = body;

    // 1. Log the Social Posts in the database
    for (const platform of platforms) {
      await prisma.socialPost.create({
        data: {
          galleryId,
          platform,
          status: 'PENDING',
          caption,
          createdAt: new Date(),
        }
      });
    }

    // 2. Simulate Background Worker Delay (Meta/LinkedIn Graph API)
    // In production, this would be a queue (BullMQ/Redis)
    console.log(`[MARKETING_SYNC] Dispatching to: ${platforms.join(', ')}`);
    console.log(`[CAPTION] ${caption}`);
    if (watermark) console.log(`[WATERMARK] Spectrum 2D Logo Applied.`);

    return NextResponse.json({ 
      success: true, 
      message: `Marketing blast initiated for ${platforms.length} channels. Status: SYNCING.` 
    }, { status: 202 });

  } catch (err: any) {
    console.error('SOCIAL_SYNC_FAILURE:', err);
    return NextResponse.json({ error: 'Failed to sync with social platforms.' }, { status: 500 });
  }
}
