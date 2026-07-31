import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Sparkles,
  Bot,
  User,
  Loader2,
  Trash2,
  Lightbulb,
  Copy,
  Check,
  TrendingUp,
  BarChart3,
  Brain,
} from 'lucide-react';
import { ChatMessage } from '../../types';
import { sendGeminiChatMessage } from '../../services/geminiService';
import { SAMPLE_CHAT_HISTORY } from '../../data/mockData';
import { useDashboard } from '../../context/DashboardContext';

export const AIChatWindow: React.FC = () => {
  const { kpis, predictionResult } = useDashboard();
  const [messages, setMessages] = useState<ChatMessage[]>(SAMPLE_CHAT_HISTORY);
  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [isThinking, setIsThinking] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    'Analyze our revenue growth drivers and SHAP metrics',
    'What factors contribute to customer churn?',
    'Explain the XGBoost sales forecast for next quarter',
    'Provide 3 immediate cost reduction recommendations',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputPrompt;
    if (!text.trim() || isThinking) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsThinking(true);

    try {
      const chatContext = {
        kpis: kpis.map((k) => ({ title: k.title, value: k.value, change: k.change })),
        prediction: {
          metric: predictionResult.targetMetric,
          predictedValue: predictionResult.predictedValue,
          confidence: predictionResult.confidenceScore,
        },
      };

      const historyFormatted = messages.map((m) => ({
        sender: m.sender,
        content: m.content,
      }));

      const replyText = await sendGeminiChatMessage([...historyFormatted, { sender: 'user', content: text }], chatContext);

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        content: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'ai',
        content: `⚠️ Communication error: ${err.message || 'Unable to connect to Gemini AI Assistant.'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'msg-reset',
        sender: 'ai',
        content: 'Conversation thread cleared. How can I assist with your business metrics or predictive analytics?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              AuraBI Assistant <span className="text-[10px] bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold px-2 py-0.5 rounded-full">Gemini 3.6</span>
            </h3>
            <p className="text-[11px] text-slate-400">Natural Language Analytics & Explainable Decision Support</p>
          </div>
        </div>

        <button
          onClick={clearChat}
          className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800/60 rounded-xl transition-colors"
          title="Clear Conversation"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Message Thread */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  isUser
                    ? 'bg-blue-600 text-white'
                    : 'bg-purple-600/20 text-purple-300 border border-purple-500/30'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`relative group p-4 rounded-2xl text-xs leading-relaxed transition-all ${
                  isUser
                    ? 'bg-blue-600 text-white rounded-tr-none shadow-lg shadow-blue-600/10'
                    : 'bg-slate-800/80 border border-slate-700/80 text-slate-200 rounded-tl-none shadow-md'
                }`}
              >
                {!isUser && (
                  <button
                    onClick={() => handleCopyMessage(msg.id, msg.content)}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-white transition-opacity"
                    title="Copy response"
                  >
                    {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                )}

                <p className="whitespace-pre-wrap font-sans">{msg.content}</p>

                <p className={`text-[10px] mt-2 text-right ${isUser ? 'text-blue-200' : 'text-slate-500'}`}>
                  {msg.timestamp}
                </p>
              </div>
            </div>
          );
        })}

        {isThinking && (
          <div className="flex items-center gap-3 text-xs text-slate-400 bg-slate-800/40 p-3.5 rounded-2xl border border-slate-800/60 max-w-xs">
            <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />
            <span className="font-medium animate-pulse">Aura AI is analyzing business telemetry...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts Bar */}
      <div className="px-6 py-2.5 bg-slate-950/40 border-t border-slate-800/60 overflow-x-auto whitespace-nowrap custom-scrollbar flex items-center gap-2">
        <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        {suggestedPrompts.map((promptText, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(promptText)}
            className="text-[11px] font-medium bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 px-3 py-1 rounded-full transition-colors shrink-0"
          >
            {promptText}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <div className="p-4 bg-slate-950/80 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-3"
        >
          <input
            type="text"
            placeholder="Ask anything about revenue, forecasts, SHAP factors, or risk mitigation..."
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            disabled={isThinking}
            className="flex-1 bg-slate-900 text-slate-100 placeholder-slate-500 text-xs rounded-xl px-4 py-3 border border-slate-700/80 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!inputPrompt.trim() || isThinking}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/20 flex items-center gap-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
