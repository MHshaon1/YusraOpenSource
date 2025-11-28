import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import {
  processYusraQuery,
  generateStrategicPlan,
  analyzeBusinessData,
  checkOllamaHealth,
} from "./ollama";
import { transcribeAudioBuffer, checkWhisperHealth } from "./whisper";
import { synthesizeSpeech, checkPiperHealth, listAvailableVoices } from "./piper";
import {
  querySchema,
  strategicPlanRequestSchema,
  analysisRequestSchema,
} from "@shared/schema";

const upload = multer({ storage: multer.memoryStorage() });

const DEMO_MODE = process.env.DEMO_MODE !== "false";

function getDemoResponse(query: string, language: string): string {
  const responses: Record<string, Record<string, string>> = {
    en: {
      default: `Hello! I'm Yusra, your intelligent business assistant. I received your message: "${query.slice(0, 50)}..."\n\nTo enable full AI responses, please ensure Ollama is running locally with 'ollama serve' and you have pulled the llama3.2:3b model.\n\nFor now, I can help you understand the features:\n- Strategic Planning: Generate comprehensive business plans\n- Data Analysis: Analyze your business metrics\n- Voice Interaction: Speak naturally with me\n\nHow can I assist you today?`,
    },
    ar: {
      default: `مرحباً! أنا يسرى، مساعدك الذكي للأعمال. لقد تلقيت رسالتك.\n\nلتمكين الردود الكاملة بالذكاء الاصطناعي، يرجى التأكد من تشغيل Ollama محلياً.`,
    },
    bn: {
      default: `হ্যালো! আমি ইউসরা, আপনার বুদ্ধিমান ব্যবসা সহকারী। আমি আপনার বার্তা পেয়েছি।\n\nসম্পূর্ণ AI প্রতিক্রিয়া সক্ষম করতে, অনুগ্রহ করে নিশ্চিত করুন Ollama স্থানীয়ভাবে চলছে।`,
    },
  };
  return responses[language]?.default || responses.en.default;
}

function getDemoPlan(goal: string, industry: string, timeframe: string): string {
  return `# Strategic Business Plan

## Executive Summary
**Goal:** ${goal}
**Industry:** ${industry}
**Timeframe:** ${timeframe}

This is a demo strategic plan. To generate real AI-powered plans, please ensure Ollama is running locally.

## 1. Vision & Mission
- Vision: To become a leader in ${industry}
- Mission: Achieving ${goal} within ${timeframe}

## 2. Market Analysis
- Industry overview and trends
- Target market identification
- Competitive landscape assessment

## 3. Strategic Roadmap
### Phase 1: Foundation (Month 1-3)
- Market research and validation
- Team building and resource allocation
- Initial product/service development

### Phase 2: Growth (Month 4-8)
- Market entry and expansion
- Customer acquisition strategies
- Performance optimization

### Phase 3: Scale (Month 9+)
- Scaling operations
- Market expansion
- Continuous improvement

## 4. Financial Projections
- Revenue forecasts
- Cost analysis
- Break-even timeline

## 5. Risk Assessment
- Identified risks and mitigation strategies
- Contingency planning

## 6. Success Metrics
- Key Performance Indicators (KPIs)
- Milestones and review schedule

---
*Note: This is a demo plan. Connect Ollama for AI-generated comprehensive plans.*`;
}

function getDemoAnalysis(dataContext: string, analysisType: string): string {
  return `# Business Analysis Report

## Analysis Type: ${analysisType.charAt(0).toUpperCase() + analysisType.slice(1)}

### Data Context Analyzed
${dataContext.slice(0, 200)}${dataContext.length > 200 ? "..." : ""}

---

## Key Insights
- Your data indicates important patterns that warrant attention
- There are opportunities for optimization and growth
- Strategic adjustments could improve outcomes

## Trends & Patterns

### Positive Trends
- Growing momentum in key areas
- Improving efficiency metrics
- Expanding market presence

### Areas of Concern
- Monitor competitive pressures
- Watch for market changes
- Address operational bottlenecks

## Actionable Recommendations
1. Review and optimize current processes
2. Invest in growth opportunities
3. Implement monitoring systems
4. Build contingency plans

## Next Steps
1. Prioritize recommendations by impact
2. Allocate resources accordingly
3. Set up tracking metrics
4. Schedule regular reviews

---
*Note: This is a demo analysis. Connect Ollama for AI-powered insights.*`;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/health", async (_req: Request, res: Response) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  app.get("/api/health/ollama", async (_req: Request, res: Response) => {
    const isHealthy = await checkOllamaHealth();
    if (isHealthy) {
      res.json({ status: "connected", service: "ollama" });
    } else {
      res.status(503).json({ status: "disconnected", service: "ollama" });
    }
  });

  app.get("/api/health/whisper", async (_req: Request, res: Response) => {
    const isHealthy = await checkWhisperHealth();
    if (isHealthy) {
      res.json({ status: "connected", service: "whisper" });
    } else {
      res.status(503).json({ status: "disconnected", service: "whisper" });
    }
  });

  app.get("/api/health/piper", async (_req: Request, res: Response) => {
    const isHealthy = await checkPiperHealth();
    if (isHealthy) {
      res.json({ status: "connected", service: "piper" });
    } else {
      res.status(503).json({ status: "disconnected", service: "piper" });
    }
  });

  app.get("/api/conversations", async (_req: Request, res: Response) => {
    try {
      const conversations = await storage.getConversations();
      res.json(conversations);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/conversations/current", async (_req: Request, res: Response) => {
    try {
      const conversation = await storage.getCurrentConversation();
      res.json(conversation);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/conversations/:id", async (req: Request, res: Response) => {
    try {
      const conversation = await storage.getConversation(req.params.id);
      if (!conversation) {
        return res.status(404).json({ error: "Conversation not found" });
      }
      res.json(conversation);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/conversations/:id", async (req: Request, res: Response) => {
    try {
      await storage.deleteConversation(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/conversations", async (_req: Request, res: Response) => {
    try {
      await storage.deleteAllConversations();
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/messages", async (req: Request, res: Response) => {
    try {
      const conversationId = req.query.conversationId as string;
      if (!conversationId) {
        return res.json([]);
      }
      const messages = await storage.getMessages(conversationId);
      res.json(messages);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/yusra/query", async (req: Request, res: Response) => {
    try {
      const parseResult = querySchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ error: parseResult.error.message });
      }

      const { query, language, context, conversationId } = parseResult.data;

      let convId = conversationId;
      if (!convId) {
        const conv = await storage.getCurrentConversation();
        convId = conv.id;
      }

      await storage.createMessage({
        conversationId: convId,
        role: "user",
        content: query,
        audioUrl: null,
      });

      let response: string;
      const isOllamaHealthy = await checkOllamaHealth();

      if (isOllamaHealthy) {
        const history = await storage.getMessages(convId);
        const conversationHistory = history.map((m) => ({
          role: m.role,
          content: m.content,
        }));

        response = await processYusraQuery(
          query,
          language || "en",
          context || "",
          conversationHistory.slice(0, -1)
        );
      } else {
        response = getDemoResponse(query, language || "en");
      }

      await storage.createMessage({
        conversationId: convId,
        role: "assistant",
        content: response,
        audioUrl: null,
      });

      res.json({
        response,
        conversationId: convId,
        timestamp: new Date().toISOString(),
        model: isOllamaHealthy ? (process.env.OLLAMA_MODEL || "llama3.2:3b") : "demo",
      });
    } catch (error: any) {
      console.error("Query error:", error);
      res.status(500).json({ error: error.message || "AI processing failed" });
    }
  });

  app.post("/api/yusra/strategic-plan", async (req: Request, res: Response) => {
    try {
      const parseResult = strategicPlanRequestSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ error: parseResult.error.message });
      }

      const { goal, industry, timeframe } = parseResult.data;

      let plan: string;
      const isOllamaHealthy = await checkOllamaHealth();

      if (isOllamaHealthy) {
        plan = await generateStrategicPlan(goal, industry, timeframe);
      } else {
        plan = getDemoPlan(goal, industry, timeframe);
      }

      const savedPlan = await storage.createStrategicPlan({
        goal,
        industry,
        timeframe,
        content: plan,
        sections: null,
      });

      res.json({
        id: savedPlan.id,
        plan,
        timestamp: new Date().toISOString(),
        mode: isOllamaHealthy ? "ai" : "demo",
      });
    } catch (error: any) {
      console.error("Strategic plan error:", error);
      res.status(500).json({ error: error.message || "Plan generation failed" });
    }
  });

  app.post("/api/yusra/analyze", async (req: Request, res: Response) => {
    try {
      const parseResult = analysisRequestSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ error: parseResult.error.message });
      }

      const { dataContext, analysisType } = parseResult.data;

      let analysis: string;
      const isOllamaHealthy = await checkOllamaHealth();

      if (isOllamaHealthy) {
        analysis = await analyzeBusinessData(dataContext, analysisType);
      } else {
        analysis = getDemoAnalysis(dataContext, analysisType);
      }

      const savedAnalysis = await storage.createBusinessAnalysis({
        dataContext,
        analysisType,
        results: analysis,
        insights: null,
      });

      res.json({
        id: savedAnalysis.id,
        analysis,
        timestamp: new Date().toISOString(),
        mode: isOllamaHealthy ? "ai" : "demo",
      });
    } catch (error: any) {
      console.error("Analysis error:", error);
      res.status(500).json({ error: error.message || "Analysis failed" });
    }
  });

  app.post(
    "/api/yusra/transcribe",
    upload.single("audio"),
    async (req: Request, res: Response) => {
      try {
        if (!req.file) {
          return res.status(400).json({ error: "No audio file provided" });
        }

        const language = (req.body.language as string) || "en";
        const isWhisperHealthy = await checkWhisperHealth();

        if (isWhisperHealthy) {
          const result = await transcribeAudioBuffer(req.file.buffer, language);
          res.json({
            text: result.text,
            language: result.language,
            confidence: result.confidence,
          });
        } else {
          res.json({
            text: "[Whisper not available] Please ensure whisper.cpp is running locally for voice transcription.",
            language: language,
            confidence: 0,
            demo: true,
          });
        }
      } catch (error: any) {
        console.error("Transcription error:", error);
        res.json({
          text: "[Transcription unavailable] Whisper service not connected.",
          language: "en",
          confidence: 0,
          demo: true,
        });
      }
    }
  );

  app.post("/api/yusra/synthesize", async (req: Request, res: Response) => {
    try {
      const { text, language } = req.body;

      if (!text) {
        return res.status(400).json({ error: "No text provided" });
      }

      const isPiperHealthy = await checkPiperHealth();

      if (isPiperHealthy) {
        const audioBuffer = await synthesizeSpeech(text, language || "en");
        res.setHeader("Content-Type", "audio/wav");
        res.setHeader("Content-Length", audioBuffer.length);
        res.send(audioBuffer);
      } else {
        res.status(503).json({
          error: "Piper TTS not available",
          message: "Please ensure Piper is running locally for text-to-speech.",
          demo: true,
        });
      }
    } catch (error: any) {
      console.error("Synthesis error:", error);
      res.status(503).json({
        error: "Speech synthesis unavailable",
        message: "Piper service not connected.",
        demo: true,
      });
    }
  });

  app.get("/api/voices", async (_req: Request, res: Response) => {
    try {
      const isPiperHealthy = await checkPiperHealth();
      if (isPiperHealthy) {
        const voices = await listAvailableVoices();
        res.json({ voices });
      } else {
        res.json({
          voices: [
            { id: "en_US-amy-medium", name: "Amy (English)", language: "en" },
            { id: "ar_JO-kareem-medium", name: "Kareem (Arabic)", language: "ar" },
            { id: "bn_BD-default", name: "Default (Bengali)", language: "bn" },
          ],
          demo: true,
        });
      }
    } catch (error: any) {
      res.json({
        voices: [
          { id: "en_US-amy-medium", name: "Amy (English)", language: "en" },
        ],
        demo: true,
      });
    }
  });

  app.get("/api/strategic-plans", async (_req: Request, res: Response) => {
    try {
      const plans = await storage.getStrategicPlans();
      res.json(plans);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/strategic-plans/:id", async (req: Request, res: Response) => {
    try {
      const plan = await storage.getStrategicPlan(req.params.id);
      if (!plan) {
        return res.status(404).json({ error: "Plan not found" });
      }
      res.json(plan);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/analyses", async (_req: Request, res: Response) => {
    try {
      const analyses = await storage.getBusinessAnalyses();
      res.json(analyses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/analyses/:id", async (req: Request, res: Response) => {
    try {
      const analysis = await storage.getBusinessAnalysis(req.params.id);
      if (!analysis) {
        return res.status(404).json({ error: "Analysis not found" });
      }
      res.json(analysis);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/settings/health", async (_req: Request, res: Response) => {
    try {
      const [ollamaHealth, whisperHealth, piperHealth] = await Promise.all([
        checkOllamaHealth().catch(() => false),
        checkWhisperHealth().catch(() => false),
        checkPiperHealth().catch(() => false),
      ]);

      res.json({
        ollama: {
          status: ollamaHealth ? "connected" : "disconnected",
          model: process.env.OLLAMA_MODEL || "llama3.2:3b",
          endpoint: process.env.OLLAMA_HOST || "http://localhost:11434",
        },
        whisper: {
          status: whisperHealth ? "connected" : "disconnected",
          languages: ["en", "ar", "bn"],
        },
        piper: {
          status: piperHealth ? "connected" : "disconnected",
          languages: ["en", "ar", "bn"],
        },
        demoMode: !ollamaHealth,
        message: ollamaHealth
          ? "All AI services connected"
          : "Running in demo mode. Start local AI services for full functionality.",
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  return httpServer;
}
