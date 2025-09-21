import { NextRequest, NextResponse } from 'next/server';
import { tempPortfolios } from '../../../../../drizzle/schema';
import { db } from '@/lib/portfolio-db';
import { eq } from 'drizzle-orm';
import { getOrCreateSessionId, getTempDataExpiry } from '@/lib/sessionManager';

export async function POST(request: NextRequest) {
  try {
    const { portfolioData, sessionId: providedSessionId } = await request.json();

    if (!portfolioData) {
      return NextResponse.json({ error: 'Portfolio data is required' }, { status: 400 });
    }

    // Use provided session ID or generate new one
    const sessionId = providedSessionId || getOrCreateSessionId();
    const expiresAt = getTempDataExpiry();

    // Upsert temporary portfolio
    const [result] = await db.insert(tempPortfolios).values({
      sessionId,
      portfolioData: JSON.stringify(portfolioData),
      expiresAt: expiresAt.toISOString()
    }).onConflictDoUpdate({
      target: tempPortfolios.sessionId,
      set: {
        portfolioData: JSON.stringify(portfolioData),
        expiresAt: expiresAt.toISOString()
      }
    }).returning();

    if (!result) {
      return NextResponse.json({ error: 'Failed to save temporary portfolio' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      sessionId,
      portfolioId: result.id,
      expiresAt: expiresAt.toISOString(),
      message: 'Temporary portfolio saved successfully'
    });

  } catch (error) {
    console.error('Temp portfolio save error:', error);
    return NextResponse.json({ 
      error: 'Failed to save temporary portfolio' 
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    // Get temporary portfolio
    const portfolio = await db
      .select()
      .from(tempPortfolios)
      .where(eq(tempPortfolios.sessionId, sessionId))
      .limit(1);

    if (portfolio.length === 0) {
      return NextResponse.json({ error: 'Portfolio not found' }, { status: 404 });
    }

    const portfolioData = portfolio[0];

    if (!portfolioData) {
      return NextResponse.json({ error: 'Portfolio data not found' }, { status: 404 });
    }

    // Check if expired
    const expiresAt = new Date(portfolioData.expiresAt);
    if (new Date() > expiresAt) {
      // Clean up expired data
      await db.delete(tempPortfolios).where(eq(tempPortfolios.sessionId, sessionId));
      return NextResponse.json({ error: 'Portfolio has expired' }, { status: 410 });
    }

    return NextResponse.json({
      success: true,
      portfolioData: JSON.parse(portfolioData.portfolioData as string),
      expiresAt: portfolioData.expiresAt,
      createdAt: portfolioData.createdAt
    });

  } catch (error) {
    console.error('Temp portfolio get error:', error);
    return NextResponse.json({ 
      error: 'Failed to retrieve temporary portfolio' 
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    await db.delete(tempPortfolios).where(eq(tempPortfolios.sessionId, sessionId));

    return NextResponse.json({
      success: true,
      message: 'Temporary portfolio deleted successfully'
    });

  } catch (error) {
    console.error('Temp portfolio delete error:', error);
    return NextResponse.json({ 
      error: 'Failed to delete temporary portfolio' 
    }, { status: 500 });
  }
}