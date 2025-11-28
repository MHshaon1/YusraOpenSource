import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const conversations = pgTable("conversations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  language: text("language").notNull().default("en"),
  type: text("type").notNull().default("chat"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  conversationId: varchar("conversation_id").notNull(),
  role: text("role").notNull(),
  content: text("content").notNull(),
  audioUrl: text("audio_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const strategicPlans = pgTable("strategic_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  goal: text("goal").notNull(),
  industry: text("industry").notNull(),
  timeframe: text("timeframe").notNull(),
  content: text("content").notNull(),
  sections: jsonb("sections"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const businessAnalyses = pgTable("business_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  dataContext: text("data_context").notNull(),
  analysisType: text("analysis_type").notNull(),
  results: text("results").notNull(),
  insights: jsonb("insights"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertConversationSchema = createInsertSchema(conversations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export const insertStrategicPlanSchema = createInsertSchema(strategicPlans).omit({
  id: true,
  createdAt: true,
});

export const insertBusinessAnalysisSchema = createInsertSchema(businessAnalyses).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertConversation = z.infer<typeof insertConversationSchema>;
export type Conversation = typeof conversations.$inferSelect;

export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;

export type InsertStrategicPlan = z.infer<typeof insertStrategicPlanSchema>;
export type StrategicPlan = typeof strategicPlans.$inferSelect;

export type InsertBusinessAnalysis = z.infer<typeof insertBusinessAnalysisSchema>;
export type BusinessAnalysis = typeof businessAnalyses.$inferSelect;

export const querySchema = z.object({
  query: z.string().min(1),
  language: z.enum(["en", "ar", "bn"]).default("en"),
  context: z.string().optional(),
  conversationId: z.string().optional(),
});

export const strategicPlanRequestSchema = z.object({
  goal: z.string().min(1),
  industry: z.string().min(1),
  timeframe: z.string().min(1),
});

export const analysisRequestSchema = z.object({
  dataContext: z.string().min(1),
  analysisType: z.enum(["financial", "trend", "risk", "opportunity"]),
});

export type QueryRequest = z.infer<typeof querySchema>;
export type StrategicPlanRequest = z.infer<typeof strategicPlanRequestSchema>;
export type AnalysisRequest = z.infer<typeof analysisRequestSchema>;
