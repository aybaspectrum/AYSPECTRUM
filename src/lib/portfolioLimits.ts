import { portfolioLimits, generatedPortfolios } from '../../drizzle/schema';
import { db } from '@/lib/portfolio-db';
import { eq, count } from 'drizzle-orm';

/**
 * Initialize portfolio limits for different user types
 */
export async function initializePortfolioLimits() {
  const limits = [
    {
      userType: 'free',
      maxPortfolios: 2,
      maxFileSizeMb: 5,
      allowedFileTypes: JSON.stringify(['pdf', 'doc', 'docx'])
    },
    {
      userType: 'premium',
      maxPortfolios: 10,
      maxFileSizeMb: 25,
      allowedFileTypes: JSON.stringify(['pdf', 'doc', 'docx', 'xls', 'xlsx', 'google_docs', 'google_sheets'])
    },
    {
      userType: 'admin',
      maxPortfolios: 999,
      maxFileSizeMb: 100,
      allowedFileTypes: JSON.stringify(['pdf', 'doc', 'docx', 'xls', 'xlsx', 'google_docs', 'google_sheets'])
    }
  ];

  try {
    for (const limit of limits) {
      await db.insert(portfolioLimits).values(limit).onConflictDoNothing();
    }
    console.log('Portfolio limits initialized');
  } catch (error) {
    console.error('Error initializing portfolio limits:', error);
  }
}

/**
 * Get portfolio limits for a user type
 */
export async function getPortfolioLimits(userType: string = 'free') {
  try {
    const limits = await db
      .select()
      .from(portfolioLimits)
      .where(eq(portfolioLimits.userType, userType))
      .limit(1);

    if (limits.length === 0) {
      // Return default free limits if not found
      return {
        maxPortfolios: 2,
        maxFileSizeMb: 5,
        allowedFileTypes: ['pdf', 'doc', 'docx']
      };
    }

    return {
      maxPortfolios: limits[0]?.maxPortfolios || 2,
      maxFileSizeMb: limits[0]?.maxFileSizeMb || 5,
      allowedFileTypes: JSON.parse(limits[0]?.allowedFileTypes as string || '["pdf","doc","docx"]')
    };
  } catch (error) {
    console.error('Error getting portfolio limits:', error);
    return {
      maxPortfolios: 2,
      maxFileSizeMb: 5,
      allowedFileTypes: ['pdf', 'doc', 'docx']
    };
  }
}

/**
 * Check if user can create more portfolios
 */
export async function checkPortfolioLimits(userId: string, userType: string = 'free') {
  const limits = await getPortfolioLimits(userType);
  
  const userPortfolios = await db
    .select({ count: count() })
    .from(generatedPortfolios)
    .where(eq(generatedPortfolios.userId, userId));

  const currentCount = userPortfolios[0]?.count || 0;

  return {
    canCreate: currentCount < limits.maxPortfolios,
    remaining: limits.maxPortfolios - currentCount,
    maxPortfolios: limits.maxPortfolios,
    currentCount
  };
}

/**
 * Admin function to update portfolio limits
 */
export async function updatePortfolioLimits(
  userType: string,
  maxPortfolios: number,
  maxFileSizeMb: number,
  allowedFileTypes: string[]
) {
  try {
    await db
      .update(portfolioLimits)
      .set({
        maxPortfolios,
        maxFileSizeMb,
        allowedFileTypes: JSON.stringify(allowedFileTypes)
      })
      .where(eq(portfolioLimits.userType, userType));

    return { success: true };
  } catch (error) {
    console.error('Error updating portfolio limits:', error);
    return { success: false, error: 'Failed to update limits' };
  }
}