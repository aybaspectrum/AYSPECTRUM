import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-config';
import { cleanupExpiredTempData, getCleanupStats } from '@/lib/cleanupUtils';
import { initializePortfolioLimits, updatePortfolioLimits } from '@/lib/portfolioLimits';

// Admin authentication check
async function isAdmin(request: NextRequest) {
  const session = await getServerSession(authOptions);
  
  // TODO: Implement proper admin role checking
  // For now, check if user email is admin (you should use proper role-based auth)
  const adminEmails = process.env.ADMIN_EMAILS?.split(',') || [];
  
  return session?.user?.email && adminEmails.includes(session.user.email);
}

export async function GET(request: NextRequest) {
  try {
    if (!(await isAdmin(request))) {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');

    switch (action) {
      case 'cleanup-stats':
        const stats = await getCleanupStats();
        return NextResponse.json({ success: true, stats });
        
      case 'cleanup-temp':
        const cleanedCount = await cleanupExpiredTempData();
        return NextResponse.json({ 
          success: true, 
          message: `Cleaned up ${cleanedCount} expired temporary portfolios` 
        });
        
      case 'init-limits':
        await initializePortfolioLimits();
        return NextResponse.json({ 
          success: true, 
          message: 'Portfolio limits initialized' 
        });
        
      default:
        return NextResponse.json({ 
          error: 'Invalid action. Available: cleanup-stats, cleanup-temp, init-limits' 
        }, { status: 400 });
    }

  } catch (error) {
    console.error('Admin API error:', error);
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!(await isAdmin(request))) {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { action, ...data } = await request.json();

    switch (action) {
      case 'update-limits':
        const { userType, maxPortfolios, maxFileSizeMb, allowedFileTypes } = data;
        
        if (!userType || !maxPortfolios || !maxFileSizeMb || !allowedFileTypes) {
          return NextResponse.json({ 
            error: 'Missing required fields: userType, maxPortfolios, maxFileSizeMb, allowedFileTypes' 
          }, { status: 400 });
        }

        const result = await updatePortfolioLimits(
          userType,
          parseInt(maxPortfolios),
          parseInt(maxFileSizeMb),
          allowedFileTypes
        );

        if (result.success) {
          return NextResponse.json({ 
            success: true, 
            message: `Updated limits for ${userType} users` 
          });
        } else {
          return NextResponse.json({ 
            error: result.error 
          }, { status: 500 });
        }
        
      default:
        return NextResponse.json({ 
          error: 'Invalid action. Available: update-limits' 
        }, { status: 400 });
    }

  } catch (error) {
    console.error('Admin API error:', error);
    return NextResponse.json({ 
      error: 'Internal server error' 
    }, { status: 500 });
  }
}