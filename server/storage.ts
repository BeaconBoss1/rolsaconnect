import {
  users,
  carbonFootprintResults,
  type User,
  type UpsertUser,
  type CarbonFootprintResult,
  type InsertCarbonFootprintResult,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Carbon footprint operations
  createCarbonFootprintResult(
    result: InsertCarbonFootprintResult
  ): Promise<CarbonFootprintResult>;
  getUserCarbonFootprintResults(
    userId: string
  ): Promise<CarbonFootprintResult[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async createCarbonFootprintResult(
    resultData: InsertCarbonFootprintResult
  ): Promise<CarbonFootprintResult> {
    const [result] = await db
      .insert(carbonFootprintResults)
      .values(resultData)
      .returning();
    return result;
  }

  async getUserCarbonFootprintResults(
    userId: string
  ): Promise<CarbonFootprintResult[]> {
    return await db
      .select()
      .from(carbonFootprintResults)
      .where(eq(carbonFootprintResults.userId, userId))
      .orderBy(desc(carbonFootprintResults.createdAt));
  }
}

export const storage = new DatabaseStorage();
