import { drizzle } from 'drizzle-orm/postgres-js';
import { eq, lt, count } from 'drizzle-orm';
import { tempPortfolios } from '../../drizzle/schema';
import { db } from './portfolio-db';

/**
 * Cleanup utilities for temporary data
 */

/**
 * Clean up expired temporary portfolios
 * Should be run as a cron job
 */
export async function cleanupExpiredTempData(): Promise<number> {
  try {
    const result = await db
      .delete(tempPortfolios)
      .where(lt(tempPortfolios.expiresAt, new Date().toISOString()));
    
    console.log(`Cleaned up expired temp portfolios`);
    return result.rowCount || 0;
  } catch (error) {
    console.error('Error cleaning up expired temp data:', error);
    throw error;
  }
}

/**
 * Clean up specific session data
 */
export async function cleanupSessionData(sessionId: string): Promise<void> {
  try {
    await db
      .delete(tempPortfolios)
      .where(eq(tempPortfolios.sessionId, sessionId));
    
    console.log(`Cleaned up session data for: ${sessionId}`);
  } catch (error) {
    console.error('Error cleaning up session data:', error);
    throw error;
  }
}

/**
 * Get cleanup statistics
 */
export async function getCleanupStats(): Promise<{
  totalTemp: number;
  expired: number;
}> {
  try {
    const [totalResult, expiredResult] = await Promise.all([
      db.select({ count: count() }).from(tempPortfolios),
      db.select({ count: count() })
        .from(tempPortfolios)
        .where(lt(tempPortfolios.expiresAt, new Date().toISOString()))
    ]);

    return {
      totalTemp: totalResult[0]?.count || 0,
      expired: expiredResult[0]?.count || 0
    };
  } catch (error) {
    console.error('Error getting cleanup stats:', error);
    return { totalTemp: 0, expired: 0 };
  }
}