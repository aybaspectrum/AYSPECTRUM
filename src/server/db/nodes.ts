import { pgTable, uuid, text, timestamp, index } from "drizzle-orm/pg-core"

export const nodes = pgTable(
  "nodes",
  {
    id: uuid().defaultRandom().primaryKey().notNull(),
    text: text().notNull(),
    type: text().notNull(), // Made not null to match database
    sessionId: text("session_id"),
    userId: text("user_id"),
    createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
  },
  (table) => [
    index("Node_session_idx").on(table.sessionId),
    index("Node_user_idx").on(table.userId)
  ]
)
