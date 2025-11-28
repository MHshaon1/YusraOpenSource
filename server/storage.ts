import {
  type User,
  type InsertUser,
  type Conversation,
  type InsertConversation,
  type Message,
  type InsertMessage,
  type StrategicPlan,
  type InsertStrategicPlan,
  type BusinessAnalysis,
  type InsertBusinessAnalysis,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getConversations(): Promise<Conversation[]>;
  getConversation(id: string): Promise<Conversation | undefined>;
  getCurrentConversation(): Promise<Conversation>;
  createConversation(conversation: InsertConversation): Promise<Conversation>;
  updateConversation(id: string, data: Partial<InsertConversation>): Promise<Conversation | undefined>;
  deleteConversation(id: string): Promise<void>;
  deleteAllConversations(): Promise<void>;

  getMessages(conversationId: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  deleteMessages(conversationId: string): Promise<void>;

  getStrategicPlans(): Promise<StrategicPlan[]>;
  getStrategicPlan(id: string): Promise<StrategicPlan | undefined>;
  createStrategicPlan(plan: InsertStrategicPlan): Promise<StrategicPlan>;

  getBusinessAnalyses(): Promise<BusinessAnalysis[]>;
  getBusinessAnalysis(id: string): Promise<BusinessAnalysis | undefined>;
  createBusinessAnalysis(analysis: InsertBusinessAnalysis): Promise<BusinessAnalysis>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private conversations: Map<string, Conversation>;
  private messages: Map<string, Message>;
  private strategicPlans: Map<string, StrategicPlan>;
  private businessAnalyses: Map<string, BusinessAnalysis>;
  private currentConversationId: string | null;

  constructor() {
    this.users = new Map();
    this.conversations = new Map();
    this.messages = new Map();
    this.strategicPlans = new Map();
    this.businessAnalyses = new Map();
    this.currentConversationId = null;
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getConversations(): Promise<Conversation[]> {
    return Array.from(this.conversations.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getConversation(id: string): Promise<Conversation | undefined> {
    return this.conversations.get(id);
  }

  async getCurrentConversation(): Promise<Conversation> {
    if (this.currentConversationId) {
      const existing = this.conversations.get(this.currentConversationId);
      if (existing) {
        return existing;
      }
    }

    const newConv = await this.createConversation({
      title: "New Conversation",
      language: "en",
      type: "chat",
    });
    this.currentConversationId = newConv.id;
    return newConv;
  }

  async createConversation(insertConv: InsertConversation): Promise<Conversation> {
    const id = randomUUID();
    const now = new Date();
    const conversation: Conversation = {
      ...insertConv,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.conversations.set(id, conversation);
    return conversation;
  }

  async updateConversation(
    id: string,
    data: Partial<InsertConversation>
  ): Promise<Conversation | undefined> {
    const existing = this.conversations.get(id);
    if (!existing) return undefined;

    const updated: Conversation = {
      ...existing,
      ...data,
      updatedAt: new Date(),
    };
    this.conversations.set(id, updated);
    return updated;
  }

  async deleteConversation(id: string): Promise<void> {
    this.conversations.delete(id);
    await this.deleteMessages(id);
    if (this.currentConversationId === id) {
      this.currentConversationId = null;
    }
  }

  async deleteAllConversations(): Promise<void> {
    this.conversations.clear();
    this.messages.clear();
    this.currentConversationId = null;
  }

  async getMessages(conversationId: string): Promise<Message[]> {
    return Array.from(this.messages.values())
      .filter((m) => m.conversationId === conversationId)
      .sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
  }

  async createMessage(insertMsg: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMsg,
      id,
      createdAt: new Date(),
    };
    this.messages.set(id, message);

    const conv = this.conversations.get(insertMsg.conversationId);
    if (conv && conv.title === "New Conversation" && insertMsg.role === "user") {
      const title = insertMsg.content.slice(0, 50) + (insertMsg.content.length > 50 ? "..." : "");
      await this.updateConversation(insertMsg.conversationId, { title });
    }

    return message;
  }

  async deleteMessages(conversationId: string): Promise<void> {
    for (const [id, msg] of this.messages.entries()) {
      if (msg.conversationId === conversationId) {
        this.messages.delete(id);
      }
    }
  }

  async getStrategicPlans(): Promise<StrategicPlan[]> {
    return Array.from(this.strategicPlans.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getStrategicPlan(id: string): Promise<StrategicPlan | undefined> {
    return this.strategicPlans.get(id);
  }

  async createStrategicPlan(insertPlan: InsertStrategicPlan): Promise<StrategicPlan> {
    const id = randomUUID();
    const plan: StrategicPlan = {
      ...insertPlan,
      id,
      createdAt: new Date(),
    };
    this.strategicPlans.set(id, plan);
    return plan;
  }

  async getBusinessAnalyses(): Promise<BusinessAnalysis[]> {
    return Array.from(this.businessAnalyses.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getBusinessAnalysis(id: string): Promise<BusinessAnalysis | undefined> {
    return this.businessAnalyses.get(id);
  }

  async createBusinessAnalysis(
    insertAnalysis: InsertBusinessAnalysis
  ): Promise<BusinessAnalysis> {
    const id = randomUUID();
    const analysis: BusinessAnalysis = {
      ...insertAnalysis,
      id,
      createdAt: new Date(),
    };
    this.businessAnalyses.set(id, analysis);
    return analysis;
  }
}

export const storage = new MemStorage();
