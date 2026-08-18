import { createInsertSchema } from "drizzle-zod";
import {
  boolean,
  date,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { z } from "zod/v4";

export const siteSettingsTable = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: jsonb("value").$type<Record<string, unknown>>().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const noticesTable = pgTable("notices", {
  id: serial("id").primaryKey(),
  text: text("text").notNull(),
  enabled: boolean("enabled").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const newsTable = pgTable("news", {
  id: serial("id").primaryKey(),
  titleHi: text("title_hi").notNull(),
  titleEn: text("title_en").notNull(),
  date: date("date").notNull(),
  description: text("description").notNull(),
  published: boolean("published").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const facultyTable = pgTable("faculty", {
  id: serial("id").primaryKey(),
  category: text("category").default("teaching").notNull(),
  name: text("name").notNull(),
  nameEn: text("name_en").notNull(),
  role: text("role").notNull(),
  roleEn: text("role_en").notNull(),
  qualification: text("qualification").notNull(),
  imageUrl: text("image_url").default("").notNull(),
  published: boolean("published").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const galleryTable = pgTable("gallery", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  alt: text("alt").notNull(),
  imageUrl: text("image_url").notNull(),
  published: boolean("published").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const pageContentTable = pgTable("page_content", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  titleHi: text("title_hi").notNull(),
  body: text("body").notNull(),
  bodyHi: text("body_hi").notNull(),
  published: boolean("published").default(true).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const enquiriesTable = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  kind: text("kind").default("contact").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").default("").notNull(),
  subject: text("subject").default("").notNull(),
  message: text("message").notNull(),
  grade: text("grade").default("").notNull(),
  status: text("status").default("new").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSiteSettingSchema = createInsertSchema(siteSettingsTable).omit({
  id: true,
  updatedAt: true,
});
export const insertNoticeSchema = createInsertSchema(noticesTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const insertNewsSchema = createInsertSchema(newsTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertFacultySchema = z.object({
  category: z.enum(["teaching", "administrative", "group-d"]).default("teaching"),
  name: z.string().trim().min(1),
  nameEn: z.string().trim().min(1),
  role: z.string().trim().min(1),
  roleEn: z.string().trim().min(1),
  qualification: z.string().trim().min(1),
  imageUrl: z.string().trim().default(""),
  published: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export const insertGallerySchema = z.object({
  title: z.string().trim().min(1),
  alt: z.string().trim().min(1),
  imageUrl: z.string().trim().min(1),
  published: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export const insertPageContentSchema = z.object({
  slug: z.string().trim().min(1),
  title: z.string().trim().min(1),
  titleHi: z.string().trim().min(1),
  body: z.string(),
  bodyHi: z.string(),
  published: z.boolean().default(true),
});

export const insertEnquirySchema = z.object({
  kind: z.enum(["contact", "admission"]).default("contact"),
  name: z.string().trim().min(1),
  phone: z.string().trim().min(5),
  email: z.string().trim().email().or(z.literal("")).default(""),
  subject: z.string().trim().default(""),
  message: z.string().trim().min(1),
  grade: z.string().trim().default(""),
});

export const adminSchoolInfoSchema = z.object({
  name: z.string().trim().min(1),
  nameEn: z.string().trim().min(1),
  shortName: z.string().trim().min(1),
  established: z.number().int().min(1).max(3000),
  affiliation: z.string().trim().min(1),
  affiliationEn: z.string().trim().min(1),
  organization: z.string().trim().min(1),
  address: z.string().trim().min(1),
  phone: z.array(z.string().trim().min(1)).min(1).max(4),
  email: z.string().trim().email(),
  mapUrl: z.string().trim().url(),
  facebook: z.string().trim().url(),
  instagram: z.string().trim().url(),
  logoUrl: z.string().trim().min(1),
});

export type Notice = typeof noticesTable.$inferSelect;
export type News = typeof newsTable.$inferSelect;
export type Faculty = typeof facultyTable.$inferSelect;
export type GalleryItem = typeof galleryTable.$inferSelect;
export type PageContent = typeof pageContentTable.$inferSelect;
export type Enquiry = typeof enquiriesTable.$inferSelect;
export type SchoolInfo = z.infer<typeof adminSchoolInfoSchema>;