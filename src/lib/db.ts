import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from '../../drizzle/schema';

// Create a connection string from DATABASE_URL
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is required');
}

// Create a postgres client
const queryClient = postgres(connectionString);

// Create drizzle database instance with schema
export const db = drizzle(queryClient, { schema });

// Export all schema tables for convenience
export * from '../../drizzle/schema';