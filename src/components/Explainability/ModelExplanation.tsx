import React, { useState } from 'react';
import { Sparkles, Loader2, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { fetchGeminiXAIExplanation } from '../../services/geminiService';
import { SHAP_FEATURES, LIME_FACTORS } from '../../data/mockData';

export const ModelExplanation: React.FC = () => {
  const [explanationText, setExplanationText] = useState<string>(
    `### **Executive Explainable AI Audit Narrative**

**Model Prediction Summary:**
The **XGBoost Revenue Model v4.1** projects a **15.6% monthly revenue increase** to **₹14,85,000** for Q4 2026 with a **94.2% statistical confidence score**.

---

### **Primary Uplift Drivers (Positive Factors):**
1. **Marketing Campaign ROI (+₹1,42,500 SHAP Impact):** Targeted B2B search and LinkedIn ad spend (₹85,000) generated high-intent enterprise pipeline with 3.8x ROAS.
2. **Enterprise Contract Retention (+₹98,200 SHAP Impact):** Net revenue retention reached **94.2%**, locking in recurring cloud suite subscriptions.
3. **AI Feature Launch (+₹75,400 SHAP Impact):** Release of Explainable Decision Support features accelerated deal sizes.

---

### **Key Risk Factors (Negative Impacts):**
1. **Competitor Pricing Pressure (-₹48,600 SHAP Impact):** Rival vendor's 10% price cut created deal friction in mid-market accounts.
2. **Onboarding Queue Backlog (-₹22,300 SHAP Impact):** 3-day latency in custom API key setup slightly delayed recognized ARR.

---

### **Recommended Board Action:**
- Scale high-performing digital channels by **+₹15,000/mo**.
- Automate developer onboarding to eliminate setup backlogs.`
  );

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleRegenerate = async () => {
    setIsLoading(true);
    try {
      const freshText = await fetchGeminiXAIExplanation({
        predictionType: 'Monthly Revenue & Sales Growth Forecast',
        predictedValue: '₹14,85,000',
        confidence: 94.2,
        shapFeatures: SHAP_FEATURES,
        limeFactors: LIME_FACTORS,
      });
      if (freshText) {
        setExplanationText(freshText);
      }
    } catch (err) {
      console.error('Failed to regenerate XAI explanation:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 p-6 shadow-2xl relative overflow-hidden">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-white">AI-Generated Plain-English Audit Narrative</h3>
            <p className="text-xs text-slate-400">Board-ready narrative synthesis of SHAP, LIME & Decision Tree metrics</p>
          </div>
        </div>

        <button
          onClick={handleRegenerate}
          disabled={isLoading}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition-all disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-400" /> : <RefreshCw className="w-3.5 h-3.5 text-purple-400" />}
          <span>{isLoading ? 'Generating Audit...' : 'Regenerate Narrative'}</span>
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-12 space-y-3">
          <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
          <p className="text-xs text-slate-400 font-medium">Gemini AI is analyzing SHAP waterfall vectors and generating explanation...</p>
        </div>
      ) : (
        <div className="prose prose-invert max-w-none text-xs leading-relaxed text-slate-300 space-y-3 whitespace-pre-wrap font-sans">
          {explanationText}
        </div>
      )}
    </div>
  );
};
