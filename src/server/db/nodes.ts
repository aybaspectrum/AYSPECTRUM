import { pgTable, serial, text, timestamp, index } from "drizzle-orm/pg-core"

export const nodes = pgTable(
  "nodes",
  {
    id: serial("id").primaryKey(),
    text: text("text").notNull(),
    type: text("type"), // skill, curiosity, value, passion, etc.
    sessionId: text("session_id"),
    userId: text("user_id"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("Node_session_idx").on(table.sessionId),
    index("Node_user_idx").on(table.userId)
  ]
)
