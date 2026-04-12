import React, { useState } from 'react';
import { motion } from 'framer-motion';

import {
  Coffee,
  ShoppingBag,
  Car,
  Home,
  Smartphone,
  ArrowUpRight,
  ArrowDownLeft,
  Pencil,
  Trash2,
  Receipt,
  X
} from 'lucide-react';

export interface Transaction {
  id: string;
  title?: string;
  merchant?: string;
  amount: number;
  date: string;
  category: string;
  type?: string;
  paymentMethod?: string;
  description?: string;
  receipt?: string;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'food and dining':
      return <Coffee className="w-5 h-5 text-orange-500" />;
    case 'shopping':
      return <ShoppingBag className="w-5 h-5 text-purple-500" />;
    case 'transport':
      return <Car className="w-5 h-5 text-blue-500" />;
    case 'home':
      return <Home className="w-5 h-5 text-mint-600" />;
    case 'utilities':
      return <Smartphone className="w-5 h-5 text-slate-500" />;
    default:
      return <ShoppingBag className="w-5 h-5 text-slate-500" />;
  }
};

const getCategoryBg = (category: string) => {
  switch (category) {
    case 'food and dining':
      return 'bg-orange-100';
    case 'shopping':
      return 'bg-purple-100';
    case 'transport':
      return 'bg-blue-100';
    case 'home':
      return 'bg-mint-100';
    case 'utilities':
      return 'bg-slate-100';
    default:
      return 'bg-slate-100';
  }
};

interface TransactionListProps {
  transactions: Transaction[];
  showActions?: boolean;
  onEdit?: (transaction: Transaction) => void;
  onDelete?: (id: string) => void;
}

export function TransactionList({
  transactions,
  showActions = false,
  onEdit,
  onDelete,
}: TransactionListProps) {
  const [selectedReceipt, setSelectedReceipt] = useState<string | null>(null);
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-bold text-slate-800">Recent Activity</h3>
      </div>

      <motion.ul variants={container} initial="hidden" animate="show" className="space-y-3">
        {transactions.map((tx) => (
          <motion.li
            key={tx.id}
            variants={item}
            whileHover={{ scale: 1.01, backgroundColor: 'rgba(255, 255, 255, 0.8)' }}
            className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div
                className={`w-10 h-10 rounded-full ${getCategoryBg(tx.category)} flex items-center justify-center shrink-0`}
              >
                {getCategoryIcon(tx.category)}
              </div>


              <div className="min-w-0">
                <p className="font-bold text-slate-800 text-sm truncate">
                  {(tx as any).title || tx.merchant || 'Unnamed'}
                </p>
                <p className="text-xs text-slate-500 font-medium">{formatDate(tx.date)}</p>

                {tx.description && (
                  <div className="mt-1.5 px-2.5 py-1.5 bg-amber-50 border border-amber-100 rounded-lg max-w-xs">
                    <p className="text-xs text-slate-500 leading-relaxed">{tx.description}</p>
                  </div>
                )}
              </div>
            </div>



            <div className="flex items-center gap-3 ml-2 shrink-0">
              <div className="text-right">
                <p className={`font-bold text-sm ${tx.type === 'income' ? 'text-mint-600' : 'text-slate-800'}`}>
                  {`Rs. ${Math.abs(tx.amount).toLocaleString('en-LK', { minimumFractionDigits: 2 })}`}
                </p>
                {tx.type === 'income' ? (
                  <div className="flex items-center justify-end gap-1 text-[10px] text-mint-600 font-medium">
                    <ArrowDownLeft className="w-3 h-3" /> Income
                  </div>
                ) : (
                  <div className="flex items-center justify-end gap-1 text-[10px] text-slate-400 font-medium">
                    <ArrowUpRight className="w-3 h-3" /> Spent
                  </div>
                )}
              </div>

              {showActions && (
                <div className="flex items-center gap-1">
                  {(tx as any).receipt && (
                    <button
                      onClick={() => setSelectedReceipt((tx as any).receipt)}
                      title="View receipt"
                      className="p-1.5 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-all flex items-center gap-1 text-xs font-bold"
                    >
                      <Receipt className="w-4 h-4" />
                      Receipt
                    </button>
                  )}
                  <button
                    onClick={() => onEdit?.(tx)}
                    title="Edit transaction"
                    className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete?.(tx.id)}
                    title="Delete transaction"
                    className="p-1.5 text-slate-400 hover:text-coral-500 hover:bg-coral-50 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>


                </div>
              )}
            </div>
          </motion.li>
        ))}
      </motion.ul>

      {selectedReceipt && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedReceipt(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-slate-800 text-lg">Receipt</h3>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <img
              src={selectedReceipt}
              alt="Receipt"
              className="w-full rounded-xl object-contain max-h-[70vh]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
