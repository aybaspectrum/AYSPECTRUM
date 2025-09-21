import { NextRequest, NextResponse } from 'next/server';
import { cleanupExpiredTempData } from '@/lib/cleanupUtils';

/**
 * Cleanup cron job endpoint
 * Should be called periodically (e.g., daily) to clean up expired data
 */
export async function GET(request: NextRequest) {
  try {
    // Optional: Add a secret key check for security
    const authHeader = request.headers.get('authorization');
    const expectedToken = process.env.CRON_SECRET;
    
    if (expectedToken && authHeader !== `Bearer ${expectedToken}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const cleanedCount = await cleanupExpiredTempData();

    return NextResponse.json({
      success: true,
      message: `Cleanup completed. Removed ${cleanedCount} expired temporary portfolios.`,
      cleanedCount,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Cleanup cron job error:', error);
    return NextResponse.json({
      success: false,
      error: 'Cleanup failed',
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  // Same as GET for flexibility
  return GET(request);
}