import React, { useState } from 'react';
import { DECISION_TREE_SAMPLE } from '../../data/mockData';
import { DecisionTreeNode } from '../../types';
import { GitCommit, Layers, CheckCircle2, AlertTriangle } from 'lucide-react';

export const DecisionTree: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<DecisionTreeNode>(DECISION_TREE_SAMPLE);

  const renderNode = (node: DecisionTreeNode, depth = 0) => {
    const isSelected = selectedNode.id === node.id;
    const isLeaf = !node.children || node.children.length === 0;

    return (
      <div key={node.id} className="space-y-2 text-left" style={{ marginLeft: `${depth * 18}px` }}>
        <button
          onClick={() => setSelectedNode(node)}
          className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs transition-all ${
            isSelected
              ? 'bg-blue-600/20 border-blue-500 text-white shadow-lg shadow-blue-500/10'
              : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center gap-2">
            {isLeaf ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <GitCommit className="w-4 h-4 text-cyan-400 shrink-0" />
            )}
            <div>
              <p className="font-bold text-white">{node.name}</p>
              {node.rule && <p className="text-[10px] text-slate-400 font-mono">Condition: {node.rule}</p>}
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-300 border border-slate-700">
              {node.samples} Samples
            </span>
            <p className="text-[11px] font-semibold text-blue-400 mt-0.5">{node.prediction}</p>
          </div>
        </button>

        {node.children && node.children.map((child) => renderNode(child, depth + 1))}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Tree Diagram View */}
      <div className="lg:col-span-7 bg-slate-950/60 border border-slate-800 p-4 rounded-2xl space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-cyan-400" /> Interactive Decision Tree Split Diagram
          </span>
          <span className="text-[10px] text-slate-500">Click node for inspection</span>
        </div>
        <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar pr-1">
          {renderNode(DECISION_TREE_SAMPLE)}
        </div>
      </div>

      {/* Selected Node Details */}
      <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <h4 className="font-bold text-sm text-white">Selected Split Inspection</h4>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <p className="text-slate-400">Node Identifier:</p>
              <p className="font-mono font-bold text-cyan-400 mt-0.5">{selectedNode.id}</p>
            </div>
            <div>
              <p className="text-slate-400">Split Rule:</p>
              <p className="font-semibold text-white mt-0.5">{selectedNode.rule || 'Terminal Leaf Node'}</p>
            </div>
            <div>
              <p className="text-slate-400">Sample Dataset Count:</p>
              <p className="font-extrabold text-white mt-0.5">{selectedNode.samples} Transactions ({((selectedNode.samples / 1480) * 100).toFixed(1)}%)</p>
            </div>
            <div>
              <p className="text-slate-400">Node Outcome Class:</p>
              <p className="font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-2 rounded-lg mt-1">
                {selectedNode.prediction}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 mt-6">
          <p className="text-[11px] text-slate-400 italic">
            Decision trees provide deterministic rule-based auditing for compliance and regulatory reporting.
          </p>
        </div>
      </div>
    </div>
  );
};
