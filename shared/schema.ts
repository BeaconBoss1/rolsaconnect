import { sql } from "drizzle-orm";
import {
  pgTable,
  timestamp,
  varchar,
  integer,
  decimal,
  text,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Note: Session table is managed by connect-pg-simple, not Drizzle

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Carbon footprint calculation results
export const carbonFootprintResults = pgTable("carbon_footprint_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  monthlyElectricity: integer("monthly_electricity").notNull(),
  numberOfResidents: integer("number_of_residents").notNull(),
  annualCO2: decimal("annual_co2", { precision: 10, scale: 2 }).notNull(),
  annualEnergyUse: integer("annual_energy_use").notNull(),
  recommendation: text("recommendation").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCarbonFootprintResultSchema = createInsertSchema(
  carbonFootprintResults
).omit({
  id: true,
  createdAt: true,
});

export type InsertCarbonFootprintResult = z.infer<
  typeof insertCarbonFootprintResultSchema
>;
export type CarbonFootprintResult =
  typeof carbonFootprintResults.$inferSelect;
