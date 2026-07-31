import React from 'react';
import { HelpCircle, BookOpen, MessageSquare, BrainCircuit, FileCheck } from 'lucide-react';

export const HelpPage: React.FC = () => {
  const faqs = [
    {
      q: 'What is Explainable AI (XAI) and how does SHAP work?',
      a: 'SHAP (Shapley Additive exPlanations) uses game theory to calculate the precise marginal contribution (+/-) of each business variable toward the predicted revenue outcome.',
    },
    {
      q: 'How does LIME differ from SHAP?',
      a: 'While SHAP measures global variable importance, LIME fits a local surrogate model around a specific single transaction or forecast point to generate rule-based explanations.',
    },
    {
      q: 'Can I upload custom company CSV or XLSX files?',
      a: 'Yes! Navigate to "Upload Dataset" to upload monthly transaction spreadsheets. The system automatically verifies column types, null counts, and retrains predictive models.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6">
        <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-cyan-400" /> Platform Documentation & Help Center
        </h2>
        <p className="text-xs text-slate-400 mt-1">Learn how to interpret predictive models, SHAP values, and scenario forecasting.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-2">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-purple-400 shrink-0" /> {faq.q}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed pl-6">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
