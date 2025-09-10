import { pgTable, text, timestamp, index, uuid, integer, jsonb, serial } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const users = pgTable(
  "users",
  {
    id: text().default(sql`gen_random_uuid()`).primaryKey().notNull(),
    email: text().notNull(),
    passwordHash: text("password_hash"),
    createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
    name: text(),
    emailVerified: timestamp("email_verified", { mode: 'string' }),
    image: text(),
    firstName: text("first_name"),
    lastName: text("last_name"),
    phone: text(),
    bio: text(),
    socialLinks: text("social_links"),
    education: text(),
    skills: text(),
    profilePic: text("profile_pic"),
  },
  (table) => [
    index("User_email_idx").on(table.email),
  ]
);

export const posts = pgTable(
  "posts",
  {
    id: serial().primaryKey().notNull(),
    name: text().notNull(),
    createdAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
    updatedAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
  },
  (table) => [
    index("Post_name_idx").on(table.name)
  ]
)

export const nodes = pgTable(
  "nodes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    text: text("text").notNull(),
    type: text("type").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    sessionId: text("session_id"),
    userId: text("user_id"),
  },
  (table) => [
    index("Node_session_id_idx").on(table.sessionId),
    index("Node_user_id_idx").on(table.userId),
  ]
);

export const insights = pgTable(
  "insights",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    text: text("text").notNull(),
    nodesSnapshot: jsonb("nodes_snapshot").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    source: text("source").notNull(),
  }
);

export const resources = pgTable(
  "resources",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    summary: text("summary").notNull(),
    url: text("url").notNull(),
    source: text("source").notNull(),
  },
  (table) => [
    index("Resource_source_idx").on(table.source),
  ]
);

export const paths = pgTable(
  "paths",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    nodeId: uuid("node_id").notNull(),
    stepText: text("step_text").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    userId: text("user_id"),
  },
  (table) => [
    index("Path_node_id_idx").on(table.nodeId),
    index("Path_user_id_idx").on(table.userId),
  ]
);

export const journals = pgTable(
  "journals",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    pathId: uuid("path_id").notNull(),
    summaryEncrypted: text("summary_encrypted").notNull(),
    takeawayEncrypted: text("takeaway_encrypted").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    userId: text("user_id"),
  },
  (table) => [
    index("Journal_path_id_idx").on(table.pathId),
    index("Journal_user_id_idx").on(table.userId),
  ]
);

export const analytics = pgTable(
  "analytics",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    event: text("event").notNull(),
    payload: jsonb("payload").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("Analytics_event_idx").on(table.event),
  ]
);
