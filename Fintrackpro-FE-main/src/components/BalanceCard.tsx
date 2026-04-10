import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Wallet, Eye, EyeOff } from 'lucide-react';
interface BalanceCardProps {
  balance: number;
  monthlyChange: number; // Percentage
}
export function BalanceCard({ balance, monthlyChange }: BalanceCardProps) {
  const [isVisible, setIsVisible] = useState(true);
  return (
    <motion.div
      whileHover={{
        y: -4,
        boxShadow:
        '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}
      className="bg-white rounded-2xl p-6 shadow-soft border border-slate-100 relative overflow-hidden">

      {/* Decorative background gradient */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-mint-50 to-transparent rounded-bl-full opacity-60 pointer-events-none" />

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
            <div className="p-1.5 bg-slate-100 rounded-lg">
              <Wallet className="w-4 h-4 text-slate-600" />
            </div>
            <span>Total Balance</span>
          </div>
          <button
            onClick={() => setIsVisible(!isVisible)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
            aria-label={isVisible ? 'Hide balance' : 'Show balance'}>

            {isVisible ?
            <Eye className="w-4 h-4" /> :

            <EyeOff className="w-4 h-4" />
            }
          </button>
        </div>

        <div className="mt-4 mb-6">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            {isVisible ?
           `Rs. ${balance.toLocaleString('en-LK', { minimumFractionDigits: 2 })}` :

            <span className="tracking-widest text-slate-300">••••••</span>
            }
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 px-2.5 py-1 bg-mint-100 text-mint-700 rounded-full text-xs font-bold">
            <TrendingUp className="w-3 h-3" />
            <span>+{monthlyChange}%</span>
          </div>
          <span className="text-xs text-slate-400 font-medium">
            vs last month
          </span>
        </div>
      </div>
    </motion.div>);

}