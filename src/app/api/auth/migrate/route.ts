import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-config';
import { tempPortfolios, portfolios } from '../../../../../drizzle/schema';
import { db } from '@/lib/portfolio-db';
import { eq } from 'drizzle-orm';
import { cleanupSessionData } from '@/lib/cleanupUtils';

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { sessionId } = await request.json();

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    // Get temporary portfolio data
    const tempData = await db
      .select()
      .from(tempPortfolios)
      .where(eq(tempPortfolios.sessionId, sessionId))
      .limit(1);

    if (tempData.length === 0) {
      return NextResponse.json({ 
        success: true, 
        message: 'No temporary data found to migrate' 
      });
    }

    const firstTempData = tempData[0];
    if (!firstTempData || !firstTempData.portfolioData) {
      return NextResponse.json({ error: 'Invalid temporary data' }, { status: 400 });
    }

    const portfolioData = JSON.parse(firstTempData.portfolioData as string);

    // Save to user's permanent portfolio table
    const [userPortfolio] = await db.insert(portfolios).values({
      id: session.user.id,
      data: portfolioData
    }).onConflictDoUpdate({
      target: portfolios.id,
      set: {
        data: portfolioData,
        updatedAt: new Date().toISOString()
      }
    }).returning();

    if (!userPortfolio) {
      return NextResponse.json({ error: 'Failed to create user portfolio' }, { status: 500 });
    }

    // Clean up temporary data
    await cleanupSessionData(sessionId);

    return NextResponse.json({
      success: true,
      portfolioId: userPortfolio.id,
      message: 'Temporary data migrated successfully',
      migratedData: {
        createdAt: firstTempData.createdAt,
        portfolioData: portfolioData
      }
    });

  } catch (error) {
    console.error('Migration error:', error);
    return NextResponse.json({ 
      error: 'Failed to migrate temporary data' 
    }, { status: 500 });
  }
}