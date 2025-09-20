import { pgTable, uuid, text, timestamp, index, serial, jsonb, integer } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const nodes = pgTable("nodes", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	text: text().notNull(),
	type: text().notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	sessionId: text("session_id"),
	userId: text("user_id"),
});

export const paths = pgTable("paths", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	nodeId: uuid("node_id").notNull(),
	stepText: text("step_text").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	userId: text("user_id"),
});

export const resources = pgTable("resources", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	title: text().notNull(),
	summary: text().notNull(),
	url: text().notNull(),
	source: text().notNull(),
});

export const posts = pgTable("posts", {
	id: integer().primaryKey().notNull(),
	name: text().notNull(),
	createdAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("Post_name_idx").using("btree", table.name.asc().nullsLast().op("text_ops")),
]);

export const users = pgTable("users", {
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
}, (table) => [
	index("User_email_idx").using("btree", table.email.asc().nullsLast().op("text_ops")),
]);

export const analytics = pgTable("analytics", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	event: text().notNull(),
	payload: jsonb().notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
});

export const insights = pgTable("insights", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	text: text().notNull(),
	nodesSnapshot: jsonb("nodes_snapshot").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	source: text().notNull(),
});

export const journals = pgTable("journals", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	pathId: uuid("path_id").notNull(),
	summaryEncrypted: text("summary_encrypted").notNull(),
	takeawayEncrypted: text("takeaway_encrypted").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	userId: text("user_id"),
});

export const portfolios = pgTable("portfolios", {
	id: text().default("default").primaryKey().notNull(),
	data: jsonb().notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
});
