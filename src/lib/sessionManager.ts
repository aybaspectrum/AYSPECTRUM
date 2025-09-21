import { v4 as uuidv4 } from 'uuid';

/**
 * Session Manager for non-authenticated users
 * Handles temporary session IDs for portfolio data
 */

export function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') {
    // Server-side: generate new session ID
    return uuidv4();
  }
  
  let sessionId = localStorage.getItem('temp_session_id');
  if (!sessionId) {
    sessionId = uuidv4();
    localStorage.setItem('temp_session_id', sessionId);
  }
  return sessionId;
}

export function clearSessionId(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('temp_session_id');
  }
}

export function getSessionId(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }
  return localStorage.getItem('temp_session_id');
}

/**
 * Sets expiry for temporary data (24 hours from now)
 */
export function getTempDataExpiry(): Date {
  const expiry = new Date();
  expiry.setHours(expiry.getHours() + 24);
  return expiry;
}

/**
 * Check if session data has expired
 */
export function isSessionExpired(expiresAt: string | Date): boolean {
  const expiry = typeof expiresAt === 'string' ? new Date(expiresAt) : expiresAt;
  return new Date() > expiry;
}