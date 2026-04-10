import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Trophy } from 'lucide-react';
import { ProgressBar } from './ProgressBar';
import { Confetti } from './Confetti';

export interface Goal {
  id: string;
  name: string;
  current_amount: number;
  target_amount: number;
  current?: number;   // keep for backward compat
  target?: number;
  icon?: string;
  color?: 'mint' | 'coral' | 'blue' | 'yellow';
  deadline?: string;
}

interface SavingsGoalsProps {
  goals: Goal[];
  onUpdateProgress?: (id: string, amount: number) => void;
}

export function SavingsGoals({ goals, onUpdateProgress }: SavingsGoalsProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  const handleAddFunds = (goal: Goal) => {
    const current = goal.current_amount ?? goal.current ?? 0;
    const target = goal.target_amount ?? goal.target ?? 0;
    const newCurrent = Math.min(target, current + 500);
    if (newCurrent === target && current !== target) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
    if (onUpdateProgress) {
      onUpdateProgress(goal.id, 500);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-slate-100 h-full">
      <Confetti isActive={showConfetti} />

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
            <Target className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">Savings Goals</h3>
        </div>
      </div>

      <div className="space-y-6">
        {goals.length === 0 && (
          <p className="text-slate-400 text-sm text-center py-8">No goals yet. Start by creating one!</p>
        )}
        {goals.map((goal) => {
          const current = goal.current_amount ?? goal.current ?? 0;
          const target = goal.target_amount ?? goal.target ?? 0;
          const percentage = target > 0 ? Math.round((current / target) * 100) : 0;
          const isComplete = percentage >= 100;
          return (
            <div key={goal.id} className="group">
              <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{goal.icon}</span>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{goal.name}</h4>
                    <p className="text-xs text-slate-500 font-medium">
                      {isComplete ? (
                        <span className="text-mint-600 font-bold flex items-center gap-1">
                          Goal Reached! <Trophy className="w-3 h-3" />
                        </span>
                      ) : percentage > 70 ? (
                        'Almost there! 🚀'
                      ) : (
                        'Keep going! 💪'
                      )}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800 text-sm">
                   Rs. {current.toLocaleString('en-LK')}
                    <span className="text-slate-400 font-normal text-xs">
                      {' '}/ Rs. {target.toLocaleString('en-LK')}
                    </span>
                  </p>
                </div>
              </div>

              <motion.div
                className="cursor-pointer"
                onClick={() => !isComplete && handleAddFunds(goal)}
                title={isComplete ? 'Goal complete!' : 'Click to add $500'}
                whileHover={isComplete ? {} : { scale: 1.01 }}
              >
                <ProgressBar value={current} max={target} color={goal.color ?? 'mint'} height="h-3" />
              </motion.div>

              {!isComplete && (
                <button
                  onClick={() => handleAddFunds(goal)}
                  className="mt-2 text-xs font-semibold text-mint-600 hover:text-mint-700 hover:underline transition-all"
                >
                  + Add Rs. 500
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
