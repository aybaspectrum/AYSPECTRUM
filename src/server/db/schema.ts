// PortfolioVersion table
export const portfolioVersions = pgTable("portfolio_versions", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: varchar("userId", { length: 36 }).notNull(),
  name: text("name").notNull(),
  filterSettings: json("filterSettings").notNull(),
  shareableUrlId: varchar("shareableUrlId", { length: 36 }).unique().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// InstaFolioTestData table
export const instaFolioTestData = pgTable("instafolio_test_data", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: varchar("userId", { length: 36 }).notNull(),
  name: text("name").notNull(),
  fullName: text("fullName").notNull(),
  tagline: text("tagline").notNull(),
  heroSubtitle: text("heroSubtitle").notNull(),
  aboutMe: text("aboutMe").notNull(),
  email: text("email").notNull(),
  linkedin: text("linkedin").notNull(),
  phone: text("phone"),
  calendly: text("calendly"),
  section2Label: text("section2Label").notNull(),
  section2Vars: json("section2Vars").notNull(),
  section2Vals: json("section2Vals").notNull(),
  footerTagline: text("footerTagline").notNull(),
  socialLinks: json("socialLinks").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

// Education table
export const educations = pgTable("educations", {
  id: varchar("id", { length: 36 }).primaryKey(),
  testDataId: varchar("testDataId", { length: 36 }).notNull(),
  year: text("year").notNull(),
  degree: text("degree").notNull(),
  institution: text("institution").notNull(),
  location: text("location").notNull(),
  skills: json("skills").notNull(),
});

// Project table
export const projects = pgTable("projects", {
  id: varchar("id", { length: 36 }).primaryKey(),
  testDataId: varchar("testDataId", { length: 36 }).notNull(),
  year: text("year").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  tags: json("tags").notNull(),
});

// Experience table
export const experiences = pgTable("experiences", {
  id: varchar("id", { length: 36 }).primaryKey(),
  testDataId: varchar("testDataId", { length: 36 }).notNull(),
  dateRange: text("dateRange").notNull(),
  title: text("title").notNull(),
  company: text("company").notNull(),
  achievements: json("achievements").notNull(),
});

// Skill table
export const skills = pgTable("skills", {
  id: varchar("id", { length: 36 }).primaryKey(),
  testDataId: varchar("testDataId", { length: 36 }).notNull(),
  number: text("number").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
});
import { pgTable, serial, text, timestamp, index } from "drizzle-orm/pg-core"

import { pgEnum, varchar, boolean, uuid, json, primaryKey } from "drizzle-orm/pg-core"

// Enums
export const careerEventTypeEnum = pgEnum("CareerEventType", [
  "JOB",
  "PROJECT",
  "EDUCATION",
  "ACCOMPLISHMENT",
]);

// User table
export const users = pgTable("users", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: text("name"),
  email: text("email").unique(),
  emailVerified: timestamp("emailVerified"),
  image: text("image"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  onboardingCompleted: boolean("onboardingCompleted").default(false),
  consentGranted: boolean("consentGranted").default(false),
});

// CareerEvent table
export const careerEvents = pgTable("career_events", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: varchar("userId", { length: 36 }).notNull(),
  type: careerEventTypeEnum("type").notNull(),
  title: text("title").notNull(),
  organization: text("organization").notNull(),
  description: text("description"),
  startDate: timestamp("startDate").notNull(),
  endDate: timestamp("endDate"),
});

export const posts = pgTable(
  "posts",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => [
    index("Post_name_idx").on(table.name)
  ]
)
