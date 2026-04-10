import React, { useState } from 'react';
import { useGoals } from '../hooks/useGoals';
import { SavingsGoals } from '../components/SavingsGoals';
import { GoalForm } from '../components/GoalForm';
import { Plus, Loader2 } from 'lucide-react';

export function GoalsPage() {
  const { goals, addGoal, updateGoalProgress, isLoading, error } = useGoals();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleAddGoal = async (goalData) => {
    try {
      await addGoal(goalData);
      setIsFormOpen(false);
    } catch (err) {
      console.error('Failed to add goal:', err);
    }
  };

  const handleUpdateProgress = async (id, amount) => {
    try {
      await updateGoalProgress(id, amount);
    } catch (err) {
      console.error('Failed to update goal progress:', err);
    }
  };

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Financial Goals</h1>
          <p className="text-slate-500 font-medium">Track your dreams and savings</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-slate-900 text-white px-4 py-2.5 rounded-xl font-bold shadow-lg hover:bg-slate-800 hover:shadow-xl transition-all active:scale-95 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">New Goal</span>
        </button>
      </div>

      {error && (
        <div className="p-4 bg-coral-50 text-coral-600 rounded-xl border border-coral-100 text-sm font-medium">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
        </div>
      ) : (
        <SavingsGoals goals={goals} onUpdateProgress={handleUpdateProgress} />
      )}

      {isFormOpen && (
        <GoalForm onClose={() => setIsFormOpen(false)} onSubmit={handleAddGoal} />
      )}
    </div>
  );
}
