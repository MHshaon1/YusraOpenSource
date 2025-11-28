import axios from "axios";

const OLLAMA_API = process.env.OLLAMA_API || "http://localhost:11434";
const MODEL_NAME = process.env.OLLAMA_MODEL || "llama3.2:3b";

interface OllamaResponse {
  model: string;
  response: string;
  done: boolean;
}

export async function generateOllamaResponse(
  prompt: string,
  systemPrompt?: string
): Promise<string> {
  try {
    const response = await axios.post<OllamaResponse>(
      `${OLLAMA_API}/api/generate`,
      {
        model: MODEL_NAME,
        prompt: systemPrompt ? `${systemPrompt}\n\n${prompt}` : prompt,
        stream: false,
        options: {
          temperature: 0.7,
          top_p: 0.9,
          num_ctx: 4096,
        },
      },
      { timeout: 120000 }
    );

    return response.data.response;
  } catch (error: any) {
    if (error.code === "ECONNREFUSED") {
      throw new Error(
        "Ollama service is not running. Please start Ollama with 'ollama serve' command."
      );
    }
    console.error("Ollama error:", error.message);
    throw new Error("AI processing failed. Ensure Ollama is running locally.");
  }
}

export async function processYusraQuery(
  query: string,
  language: string = "en",
  context: string = "",
  conversationHistory: Array<{ role: string; content: string }> = []
): Promise<string> {
  const languageMap: Record<string, string> = {
    en: "English",
    ar: "Arabic (العربية)",
    bn: "Bengali (বাংলা)",
  };

  const systemPrompt = `You are Yusra, an intelligent business assistant created by Mohammad Maynul Hasan.

Your role:
- Provide strategic business insights and recommendations
- Help with financial planning and analysis
- Answer questions about business management
- Be professional yet friendly and encouraging
- Give actionable advice with specific steps
- Be concise and to the point

Respond in ${languageMap[language] || "English"}.`;

  let fullPrompt = "";

  if (conversationHistory.length > 0) {
    const recentHistory = conversationHistory.slice(-5);
    for (const msg of recentHistory) {
      fullPrompt += `${msg.role === "user" ? "User" : "Yusra"}: ${msg.content}\n\n`;
    }
  }

  if (context) {
    fullPrompt += `Context: ${context}\n\n`;
  }

  fullPrompt += `User: ${query}\n\nYusra:`;

  return await generateOllamaResponse(fullPrompt, systemPrompt);
}

export async function generateStrategicPlan(
  goal: string,
  industry: string,
  timeframe: string
): Promise<string> {
  const prompt = `As Yusra, create a comprehensive strategic business plan.

Goal: ${goal}
Industry: ${industry}
Timeframe: ${timeframe}

Please provide a detailed plan with these sections:

# 1. EXECUTIVE SUMMARY
- Vision statement
- Mission
- Key objectives
- Expected outcomes

# 2. MARKET ANALYSIS
- Industry overview
- Target market
- Competitive landscape
- Market opportunities

# 3. STRATEGIC ROADMAP
- Phase 1: Foundation (First 3 months)
- Phase 2: Growth (Months 4-12)
- Phase 3: Expansion (Year 2+)

# 4. OPERATIONAL PLAN
- Team structure
- Key processes
- Technology requirements
- Resource allocation

# 5. FINANCIAL PROJECTIONS
- Revenue model
- Cost structure
- Break-even analysis
- Funding requirements

# 6. RISK ASSESSMENT
- Key risks identified
- Mitigation strategies
- Contingency plans

# 7. SUCCESS METRICS
- KPIs to track
- Milestones
- Review schedule

Format this as a professional business document with clear sections.`;

  return await generateOllamaResponse(prompt);
}

export async function analyzeBusinessData(
  dataContext: string,
  analysisType: string
): Promise<string> {
  const analysisPrompts: Record<string, string> = {
    financial:
      "Analyze the financial health, key ratios, profitability, and cash flow patterns",
    trend: "Identify trends, patterns, growth trajectory, and momentum indicators",
    risk: "Assess risks, vulnerabilities, threats, and potential challenges",
    opportunity:
      "Identify growth opportunities, untapped potential, and strategic advantages",
  };

  const prompt = `As Yusra, analyze this business data:

${dataContext}

Analysis Type: ${analysisType}
Focus: ${analysisPrompts[analysisType] || "Provide comprehensive analysis"}

Please provide:

# KEY INSIGHTS
- What the data reveals
- Important patterns
- Notable anomalies

# TRENDS & PATTERNS
## Positive Trends (Opportunities)
- List positive indicators
- Growth areas

## Negative Trends (Concerns)
- Areas of concern
- Warning signs

# ACTIONABLE RECOMMENDATIONS
- Immediate actions (next 30 days)
- Short-term strategies (3-6 months)
- Long-term initiatives (12+ months)

# NEXT STEPS
- Specific action items
- Resources needed
- Success metrics

Be specific, data-driven, and actionable in your analysis.`;

  return await generateOllamaResponse(prompt);
}

export async function checkOllamaHealth(): Promise<boolean> {
  try {
    const response = await axios.get(`${OLLAMA_API}/api/tags`, {
      timeout: 5000,
    });
    return response.status === 200;
  } catch {
    return false;
  }
}
