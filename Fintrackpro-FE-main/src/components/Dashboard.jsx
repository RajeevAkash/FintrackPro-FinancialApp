import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BalanceCard } from './BalanceCard';
import { SavingsGoals } from './SavingsGoals';
import { TransactionList } from './TransactionList';
import { AICoach } from './AICoach';
import { SpendingChart } from './SpendingChart';
import { AlertsPanel } from './AlertsPanel';
import { useTransactions } from '../hooks/useTransactions';
import { useGoals } from '../hooks/useGoals';
import { useAuth } from '../hooks/useAuth';
import api from '../api/axios';

export function Dashboard() {
  const { user } = useAuth();
  const { transactions, getBalance, getMonthlyIncome, getMonthlyExpenses } = useTransactions();
  const { goals } = useGoals();
  const [aiTips, setAiTips] = useState([]);
  const [aiTip, setAiTip] = useState('');
  const [dashboardSummary, setDashboardSummary] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        //  Check localStorage first for tips
        let tips = null;
        const cached = localStorage.getItem('ai_tips_cache');
        if (cached) {
          const { tips: cachedTips, savedAt } = JSON.parse(cached);
          const ageInHours = (Date.now() - savedAt) / (1000 * 60 * 60);
          if (ageInHours < 24 && cachedTips.length > 0) {
            tips = cachedTips;  // use cache — no API call
          }
        }

        //  Fetch summary always + tips only if cache miss
        const requests = [api.get('/api/dashboard/summary')];
        if (!tips) requests.push(api.get('/api/ai/tips'));  // only call if needed

        const [summaryRes, tipsRes] = await Promise.allSettled(requests);

        if (summaryRes.status === 'fulfilled') {
          setDashboardSummary(summaryRes.value.data);
        }

        //  If tips came from API — save to localStorage
        if (!tips && tipsRes?.status === 'fulfilled') {
          const fetchedTips = tipsRes.value.data?.tips || tipsRes.value.data;
          if (Array.isArray(fetchedTips) && fetchedTips.length > 0) {
            tips = fetchedTips;
            localStorage.setItem('ai_tips_cache', JSON.stringify({
              tips,
              savedAt: Date.now(),
            }));
          }
        }

        //  Set tips to state
        if (Array.isArray(tips) && tips.length > 0) {
          setAiTips(tips);
          setAiTip(tips[0].description || tips[0].content || '');
        }

      } catch (err) {
        console.warn('Failed to fetch dashboard data:', err?.message || err);
      }
    };

    fetchDashboardData();
  }, []);

  const balance = dashboardSummary?.balance ?? getBalance();
  const income = dashboardSummary?.income?.amount ?? getMonthlyIncome();
  const expenses = dashboardSummary?.expenses?.amount ?? getMonthlyExpenses();
  const saved = income - expenses;
  const monthlyChange = dashboardSummary?.monthlyChange ?? 0;

  const firstName =
    user?.firstName || user?.first_name || user?.name?.split(' ')[0] || 'there';

  const defaultTip =
    "Track your spending daily to stay on top of your finances. Small habits lead to big savings!";

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Welcome, {firstName}! 👋
          </h1>
          <p className="text-slate-500 font-medium">Let's make some progress today.</p>
        </div>
        {user?.avatar && (
          <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
            <img src={user.avatar} alt="Profile" className="w-full h-full" />
          </div>
        )}
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="md:col-span-7 lg:col-span-8 space-y-6">
          <BalanceCard balance={balance} monthlyChange={monthlyChange} />

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm text-center">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Income</p>
              <p className="text-mint-600 font-bold text-lg">
                Rs. {income.toLocaleString('en-LK')}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm text-center">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Spent</p>
              <p className="text-coral-500 font-bold text-lg">
                Rs. {expenses.toLocaleString('en-LK')}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm text-center">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Saved</p>
              <p className="text-blue-500 font-bold text-lg">
                Rs. {saved.toLocaleString('en-LK')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SpendingChart data={transactions} />
            <AlertsPanel />
          </div>

          <TransactionList transactions={transactions.slice(0, 5)} />
        </div>

        {/* Right Column */}
        <div className="md:col-span-5 lg:col-span-4 space-y-6">
          <AICoach tip={aiTip || defaultTip} tips={aiTips} />
          <SavingsGoals goals={goals} />
        </div>
      </div>
    </div>
  );
}
