export interface ChatMessageRequest {
  messages: { sender: string; content: string }[];
  context?: any;
}

export const sendGeminiChatMessage = async (messages: { sender: string; content: string }[], context?: any) => {
  try {
    const response = await fetch('/api/gemini/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, context }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to communicate with AI Assistant service.');
    }

    const data = await response.json();
    return data.message;
  } catch (error: any) {
    console.error('geminiService sendGeminiChatMessage error:', error);
    throw error;
  }
};

export const fetchGeminiInsights = async (topic: string, metrics: any, datasetSummary?: any) => {
  try {
    const response = await fetch('/api/gemini/insight', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, metrics, datasetSummary }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to fetch AI insights.');
    }

    const data = await response.json();
    return data.insight;
  } catch (error: any) {
    console.error('geminiService fetchGeminiInsights error:', error);
    throw error;
  }
};

export const fetchGeminiXAIExplanation = async (payload: {
  predictionType: string;
  predictedValue: string;
  confidence: number;
  shapFeatures: any[];
  limeFactors: any[];
}) => {
  try {
    const response = await fetch('/api/gemini/explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to generate AI explanation.');
    }

    const data = await response.json();
    return data.explanation;
  } catch (error: any) {
    console.error('geminiService fetchGeminiXAIExplanation error:', error);
    throw error;
  }
};
