import { pgTable, uuid, text, timestamp, jsonb, index, integer, serial } from "drizzle-orm/pg-core"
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

export const portfolios = pgTable("portfolios", {
	id: text().default('default').primaryKey().notNull(),
	data: jsonb().notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
});

export const generatedPortfolios = pgTable("generated_portfolios", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	uuProfileId: uuid("uu_profile_id").notNull(),
	userId: text("user_id").notNull(),
	portfolioType: text("portfolio_type").notNull(),
	portfolioData: jsonb("portfolio_data").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	isActive: text("is_active").default('true').notNull(),
}, (table) => [
	index("generated_portfolios_user_id_idx").using("btree", table.userId.asc().nullsLast().op("text_ops")),
	index("generated_portfolios_uu_profile_id_idx").using("btree", table.uuProfileId.asc().nullsLast().op("uuid_ops")),
]);

export const portfolioLimits = pgTable("portfolio_limits", {
	userType: text("user_type").primaryKey().notNull(),
	maxPortfolios: integer("max_portfolios").notNull(),
	maxFileSizeMb: integer("max_file_size_mb").notNull(),
	allowedFileTypes: jsonb("allowed_file_types").notNull(),
});

export const tempPortfolios = pgTable("temp_portfolios", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	sessionId: text("session_id").notNull(),
	portfolioData: jsonb("portfolio_data").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	expiresAt: timestamp("expires_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("temp_portfolios_expires_at_idx").using("btree", table.expiresAt.asc().nullsLast().op("timestamp_ops")),
	index("temp_portfolios_session_id_idx").using("btree", table.sessionId.asc().nullsLast().op("text_ops")),
]);

export const userUploadedFiles = pgTable("user_uploaded_files", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	fileName: text("file_name").notNull(),
	fileType: text("file_type").notNull(),
	fileSize: integer("file_size").notNull(),
	filePath: text("file_path").notNull(),
	uploadDate: timestamp("upload_date", { mode: 'string' }).defaultNow().notNull(),
	processed: text().default('false').notNull(),
}, (table) => [
	index("user_uploaded_files_user_id_idx").using("btree", table.userId.asc().nullsLast().op("text_ops")),
]);

export const uuProfileDataTable = pgTable("uu_profile_data_table", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: text("user_id").notNull(),
	sourceFiles: jsonb("source_files").notNull(),
	extractedData: jsonb("extracted_data").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
	version: integer().default(1).notNull(),
}, (table) => [
	index("uu_profile_user_id_idx").using("btree", table.userId.asc().nullsLast().op("text_ops")),
]);

export const posts = pgTable("posts", {
	id: serial().primaryKey().notNull(),
	name: text().notNull(),
	createdAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("Post_name_idx").using("btree", table.name.asc().nullsLast().op("text_ops")),
]);

export const users = pgTable("users", {
	id: text().default(sql`gen_random_uuid()::text`).primaryKey().notNull(),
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
