import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

interface AICoachProps {
  tip: string;
  tips?: { title: string; description: string; priority: string }[];
}

export function AICoach({ tip, tips = [] }: AICoachProps) {
  const [expanded, setExpanded] = useState(false);

  const priorityColor = (priority: string) => {
    if (priority === 'high') return 'bg-red-100 text-red-600';
    if (priority === 'medium') return 'bg-yellow-100 text-yellow-600';
    return 'bg-green-100 text-green-600';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-gradient-to-br from-indigo-50 to-white p-5 rounded-xl border border-indigo-100 shadow-soft relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-100 rounded-full -mr-10 -mt-10 opacity-50 blur-xl"></div>

      <div className="flex items-start gap-4 relative z-10">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-200 animate-float">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
        </div>

        <div className="flex-1">
          <h3 className="text-sm font-bold text-indigo-900 mb-1 flex items-center gap-2">
            Coach Fin
            <span className="px-2 py-0.5 bg-indigo-100 text-indigo-600 text-[10px] rounded-full uppercase tracking-wider font-bold">
              AI Tip
            </span>
          </h3>

          {/* Show first tip always */}
          <p className="text-slate-600 text-sm leading-relaxed mb-3">{tip}</p>

          {/* Show all tips when expanded */}
          {expanded && tips.length > 1 && (
            <div className="space-y-3 mt-3 border-t border-indigo-100 pt-3">
              {tips.slice(1).map((t, i) => (
                <div key={i} className="bg-white rounded-lg p-3 border border-indigo-50 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-bold text-indigo-900">{t.title}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${priorityColor(t.priority)}`}>
                      {t.priority}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{t.description}</p>
                </div>
              ))}
            </div>
          )}

           {/* See more / less button  */}
          {tips.length > 1 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs font-semibold text-indigo-600 flex items-center gap-1 hover:gap-2 transition-all mt-2"
            >
              {expanded ? (
                <><ChevronUp className="w-3 h-3" /> Show less</>
              ) : (
                <><ChevronDown className="w-3 h-3" /> See {tips.length - 1} more tips <ArrowRight className="w-3 h-3" /></>
              )}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}