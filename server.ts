import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Healthcheck
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Gemini Chat Endpoint
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages, context } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format" });
    }

    const ai = getGeminiClient();

    // Prepare system instructions and prompt
    const systemInstruction = `You are "AuraBI", an elite Senior AI Business Intelligence & Explainable Analytics Advisor. 
Your goal is to provide concise, data-backed strategic insights, explain predictive metrics (SHAP, LIME, XGBoost forecasts), and guide executive decision-making.
Currency: Always express financial and monetary metrics in Indian Rupees (INR / ₹).
Formatting: Use markdown formatting with bullet points, key metric highlights (**bold**), and clear action items.
Context about current application state: ${JSON.stringify(context || {})}`;

    // Format conversation history for Gemini
    const lastUserMsg = messages[messages.length - 1];
    const promptText = lastUserMsg ? lastUserMsg.content : "Provide an executive summary of current business performance.";

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: promptText,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I was unable to generate an analytical response. Please try rephrasing your prompt.";
    return res.json({ message: replyText });
  } catch (error: any) {
    console.error("Error in /api/gemini/chat:", error);
    return res.status(500).json({
      error: error.message || "Failed to process chat request via Gemini API.",
    });
  }
});

// Gemini Executive Insight Generator
app.post("/api/gemini/insight", async (req, res) => {
  try {
    const { topic, metrics, datasetSummary } = req.body;
    const ai = getGeminiClient();

    const systemInstruction = "You are an Executive Business Intelligence Specialist. Generate high-impact business insights, SWOT items, and risk metrics.";

    const prompt = `Analyze the following business dataset / KPI metrics for topic: "${topic || 'General Performance'}".
Current Metrics: ${JSON.stringify(metrics || {})}
Data Summary: ${JSON.stringify(datasetSummary || {})}

Provide a structured JSON response with:
1. "summary": A compelling 2-sentence executive summary.
2. "strengths": Array of 3 key business strengths.
3. "weaknesses": Array of 3 areas needing operational improvement.
4. "opportunities": Array of 3 revenue expansion/growth paths.
5. "threats": Array of 3 market/inventory/operational risks.
6. "keyRecommendation": 1 urgent strategic recommendation.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    const jsonText = response.text || "{}";
    let parsedData = {};
    try {
      parsedData = JSON.parse(jsonText);
    } catch {
      parsedData = { summary: jsonText };
    }

    return res.json({ insight: parsedData });
  } catch (error: any) {
    console.error("Error in /api/gemini/insight:", error);
    return res.status(500).json({ error: error.message || "Failed to generate AI insights." });
  }
});

// Gemini Explainable AI (XAI) Narrative Generator
app.post("/api/gemini/explain", async (req, res) => {
  try {
    const { predictionType, predictedValue, confidence, shapFeatures, limeFactors } = req.body;
    const ai = getGeminiClient();

    const prompt = `Translate these Machine Learning model outputs into a clear, board-level Explainable AI (XAI) narrative.
Prediction Goal: ${predictionType}
Predicted Result: ${predictedValue}
Model Confidence: ${confidence}%
Top SHAP Features: ${JSON.stringify(shapFeatures || [])}
LIME Local Factors: ${JSON.stringify(limeFactors || [])}

Provide:
1. Executive Narrative: Why the model predicted this result.
2. Key Positive Drivers: Bullet points on what pushed the score up.
3. Key Risk Factors: Bullet points on what pulled the score down.
4. Actionable Steps: What executive decisions should be taken next.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an AI Explainability (XAI) Auditor explaining SHAP and LIME values to business executives.",
      },
    });

    return res.json({ explanation: response.text });
  } catch (error: any) {
    console.error("Error in /api/gemini/explain:", error);
    return res.status(500).json({ error: error.message || "Failed to generate AI explanation." });
  }
});

// Vite Middleware for Dev / Static serving for Production
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

setupServer().catch((err) => {
  console.error("Failed to start server:", err);
});
