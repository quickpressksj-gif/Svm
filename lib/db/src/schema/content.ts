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
export type SchoolInfo = z.infer<typeof adminSchoolInfoSchema>;