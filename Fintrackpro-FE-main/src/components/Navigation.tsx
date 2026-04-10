import React from 'react';
import { motion } from 'framer-motion';
import { Home, Target, Receipt, Sparkles } from 'lucide-react';
export type Tab = 'dashboard' | 'goals' | 'transactions' | 'tips';
interface NavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}
export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
  {
    id: 'dashboard',
    label: 'Home',
    icon: Home
  },
  {
    id: 'goals',
    label: 'Goals',
    icon: Target
  },
  {
    id: 'transactions',
    label: 'Activity',
    icon: Receipt
  },
  {
    id: 'tips',
    label: 'Coach',
    icon: Sparkles
  }] as
  const;
  return (
    <>
      {/* Desktop Top Navigation */}
      <nav className="hidden md:flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm w-fit mx-auto mb-8">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                relative px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2
                ${isActive ? 'text-mint-700' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}
              `}>

              {isActive &&
              <motion.div
                layoutId="activeTabDesktop"
                className="absolute inset-0 bg-mint-100 rounded-xl"
                transition={{
                  type: 'spring',
                  bounce: 0.2,
                  duration: 0.6
                }} />

              }
              <span className="relative z-10 flex items-center gap-2">
                <Icon
                  className={`w-4 h-4 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />

                {tab.label}
              </span>
            </button>);

        })}
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 pb-safe pt-2 px-6 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] z-50">
        <div className="flex justify-between items-center max-w-md mx-auto h-16">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="relative flex flex-col items-center justify-center w-16 h-full">

                {isActive &&
                <motion.div
                  layoutId="activeTabMobile"
                  className="absolute -top-2 w-10 h-1 bg-mint-500 rounded-full"
                  transition={{
                    type: 'spring',
                    bounce: 0.2,
                    duration: 0.6
                  }} />

                }
                <motion.div
                  animate={{
                    y: isActive ? -4 : 0,
                    scale: isActive ? 1.1 : 1,
                    color: isActive ? '#34d399' : '#94a3b8'
                  }}
                  className="flex flex-col items-center gap-1">

                  <Icon
                    className={`w-6 h-6 ${isActive ? 'stroke-[2.5px] fill-mint-100' : 'stroke-2'}`} />

                  <span className="text-[10px] font-bold">{tab.label}</span>
                </motion.div>
              </button>);

          })}
        </div>
      </nav>
    </>);

}