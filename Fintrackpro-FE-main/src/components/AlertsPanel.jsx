import React, { useEffect, useState } from 'react';
import { CalendarClock, ArrowRight, AlertTriangle } from 'lucide-react';
import { useBills } from '../hooks/useBills';
import api from '../api/axios';

const getDaysDue = (dateStr) => {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const datePart = String(dateStr).split('T')[0];
  const [year, month, day] = datePart.split('-');
  const due = new Date(Number(year), Number(month) - 1, Number(day));
  return Math.round((due - today) / (1000 * 60 * 60 * 24));
};

export function AlertsPanel() {
  const { bills } = useBills();
  const [budgetStatus, setBudgetStatus] = useState(null);

  useEffect(() => {
    api.get('/api/analytics/status')
      .then((res) => setBudgetStatus(res.data))
      .catch(() => setBudgetStatus(null));
  }, []);

  // --- Overspending alert logic ---
  const isWarning = budgetStatus?.budget_status === 'Warning';
  const isOverBudget = budgetStatus?.budget_status === 'Over Budget';
  const showSpendingAlert = isWarning || isOverBudget;

  const spentAmount = Number(budgetStatus?.current_spending ?? 0).toLocaleString('en-LK', { minimumFractionDigits: 2 });
  const incomeAmount = Number(budgetStatus?.current_income ?? 0).toLocaleString('en-LK', { minimumFractionDigits: 2 });
  const avgDaily = Number(budgetStatus?.average_daily_spending ?? 0).toLocaleString('en-LK', { minimumFractionDigits: 2 });

  const alertMessage = isOverBudget
    ? `You've exceeded your monthly income! Spent LKR ${spentAmount} of LKR ${incomeAmount}.`
    : `Spending is high — LKR ${spentAmount} spent. Avg LKR ${avgDaily}/day. Slow down to stay on track.`;

  // --- Upcoming bills logic ---
  const upcomingBills = bills
    .filter((b) => {
      if (b.is_paid) return false;
      const days = getDaysDue(b.due_date);
      return days !== null && days >= 0 && days <= 7;
    })
    .sort((a, b) => new Date(a.due_date) - new Date(b.due_date));

  return (
    <div className="space-y-3">

      {/* Overspending Alert */}
      {showSpendingAlert && (
        <div className={`p-4 rounded-2xl border flex items-start gap-3 ${
          isOverBudget
            ? 'bg-coral-50 border-coral-100'
            : 'bg-yellow-50 border-yellow-100'
        }`}>
          <div className={`p-2 bg-white rounded-xl shadow-sm shrink-0 ${
            isOverBudget ? 'text-coral-500' : 'text-yellow-500'
          }`}>
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h4 className={`font-bold text-sm ${
              isOverBudget ? 'text-coral-900' : 'text-yellow-900'
            }`}>
              {isOverBudget ? 'Over Budget!' : 'Spending Warning'}
            </h4>
            <p className={`text-xs mt-1 leading-relaxed ${
              isOverBudget ? 'text-coral-700' : 'text-yellow-700'
            }`}>
              {alertMessage}
            </p>
          </div>
        </div>
      )}

      {/* Upcoming Bills */}
      {upcomingBills.length === 0 ? (
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-3">
          <CalendarClock className="w-5 h-5 text-slate-400" />
          <p className="text-slate-500 text-sm font-medium">No upcoming bills in the next 7 days.</p>
        </div>
      ) : (
        <>
          <h3 className="text-base font-bold text-slate-800">Upcoming Bills</h3>
          {upcomingBills.map((bill) => {
            const daysUntilDue = getDaysDue(bill.due_date);
            const dueLabel =
              daysUntilDue === 0 ? 'due today' :
              daysUntilDue === 1 ? 'due tomorrow' :
              `due in ${daysUntilDue} days`;

            const formattedAmount = Number(bill.amount).toLocaleString('en-LK', { minimumFractionDigits: 2 });

            const colorClass =
              daysUntilDue <= 1
                ? { bg: 'bg-coral-50', border: 'border-coral-100', icon: 'text-coral-500', title: 'text-coral-900', text: 'text-coral-700', btn: 'text-coral-600' }
                : daysUntilDue <= 3
                ? { bg: 'bg-yellow-50', border: 'border-yellow-100', icon: 'text-yellow-500', title: 'text-yellow-900', text: 'text-yellow-700', btn: 'text-yellow-600' }
                : { bg: 'bg-blue-50', border: 'border-blue-100', icon: 'text-blue-500', title: 'text-blue-900', text: 'text-blue-700', btn: 'text-blue-600' };

            return (
              <div key={bill.id} className={`${colorClass.bg} p-4 rounded-2xl border ${colorClass.border} flex items-start gap-3`}>
                <div className={`p-2 bg-white rounded-xl ${colorClass.icon} shadow-sm shrink-0`}>
                  <CalendarClock className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className={`font-bold ${colorClass.title} text-sm`}>Upcoming Bill</h4>
                  <p className={`${colorClass.text} text-xs mt-1`}>
                    {bill.name} (LKR {formattedAmount}) is {dueLabel}.
                  </p>
                </div>
                <button className={`${colorClass.btn} hover:opacity-75 transition-colors`}>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </>
      )}

    </div>
  );
}