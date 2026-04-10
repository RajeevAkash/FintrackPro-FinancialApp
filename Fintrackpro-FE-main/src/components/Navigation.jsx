import React from 'react';
import { motion } from 'framer-motion';
import { Home, Target, Receipt, Sparkles, PieChart, Calendar } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { id: 'dashboard', label: 'Home', icon: Home, path: '/' },
    { id: 'transactions', label: 'Activity', icon: Receipt, path: '/transactions' },
    { id: 'budget', label: 'Budget', icon: PieChart, path: '/budget' },
    { id: 'goals', label: 'Goals', icon: Target, path: '/goals' },
    { id: 'bills', label: 'Bills', icon: Calendar, path: '/bills' },
    { id: 'tips', label: 'Coach', icon: Sparkles, path: '/tips' },
  ];

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <>
      {/* Desktop Top Navigation */}
      <nav className="hidden md:flex items-center gap-1 bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm w-fit mx-auto mb-8 overflow-x-auto max-w-full">
        {tabs.map((tab) => {
          const active = isActive(tab.path);
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className={`
                relative px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 whitespace-nowrap
                ${active ? 'text-mint-700' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}
              `}
            >
              {active && (
                <motion.div
                  layoutId="activeTabDesktop"
                  className="absolute inset-0 bg-mint-100 rounded-xl"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Icon className={`w-4 h-4 ${active ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 pb-safe pt-2 px-2 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] z-50">
        <div className="flex justify-between items-center max-w-md mx-auto h-16">
          {tabs.slice(0, 5).map((tab) => {
            const active = isActive(tab.path);
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className="relative flex flex-col items-center justify-center w-full h-full"
              >
                {active && (
                  <motion.div
                    layoutId="activeTabMobile"
                    className="absolute -top-2 w-10 h-1 bg-mint-500 rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <motion.div
                  animate={{
                    y: active ? -4 : 0,
                    scale: active ? 1.1 : 1,
                    color: active ? '#34d399' : '#94a3b8',
                  }}
                  className="flex flex-col items-center gap-1"
                >
                  <Icon className={`w-6 h-6 ${active ? 'stroke-[2.5px] fill-mint-100' : 'stroke-2'}`} />
                  <span className="text-[10px] font-bold">{tab.label}</span>
                </motion.div>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
