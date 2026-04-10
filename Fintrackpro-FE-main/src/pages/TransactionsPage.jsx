import React, { useState } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { TransactionList } from '../components/TransactionList';
import { TransactionForm } from '../components/TransactionForm';
import { TransactionFilters } from '../components/TransactionFilters';
import { Plus, Loader2 } from 'lucide-react';

export function TransactionsPage() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction, isLoading, error } =
    useTransactions();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [filters, setFilters] = useState({
    type: 'all',
    category: 'all',
    dateRange: 'all',
  });

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleAddTransaction = async (data) => {
    try {
      await addTransaction(data);
      setIsFormOpen(false);
    } catch (err) {
      console.error('Failed to add transaction:', err);
    }
  };

  const handleUpdateTransaction = async (data) => {
    try {
      await updateTransaction(editingTransaction.id, data);
      setEditingTransaction(null);
    } catch (err) {
      console.error('Failed to update transaction:', err);
    }
  };

  const handleEditClick = (transaction) => {
    setEditingTransaction(transaction);
  };

  const handleDeleteClick = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return;
    try {
      await deleteTransaction(id);
    } catch (err) {
      console.error('Failed to delete transaction:', err);
    } finally {
      // deletion completed
    }
  };

  const filteredTransactions = transactions.filter((t) => {
    if (filters.type !== 'all' && t.type !== filters.type) return false;
    if (filters.category !== 'all' && t.category !== filters.category) return false;

    //  Date range filter
    if (filters.dateRange !== 'all') {
      const txDate = new Date(t.date);
      const now = new Date();

      if (filters.dateRange === 'thisMonth') {
        // Same year and same month as today
        if (
          txDate.getFullYear() !== now.getFullYear() ||
          txDate.getMonth() !== now.getMonth()
        ) return false;

      } else if (filters.dateRange === 'lastMonth') {
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        if (
          txDate.getFullYear() !== lastMonth.getFullYear() ||
          txDate.getMonth() !== lastMonth.getMonth()
        ) return false;

      } else if (filters.dateRange === 'last3Months') {
        const threeMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
        if (txDate < threeMonthsAgo) return false;
      }
    }

    return true;
  });

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Transactions</h1>
          <p className="text-slate-500 font-medium">Manage your income and expenses</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-slate-900 text-white px-4 py-2.5 rounded-xl font-bold shadow-lg hover:bg-slate-800 hover:shadow-xl transition-all active:scale-95 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Add New</span>
        </button>
      </div>

      <TransactionFilters filters={filters} onFilterChange={handleFilterChange} />

      {error && (
        <div className="p-4 bg-coral-50 text-coral-600 rounded-xl border border-coral-100 text-sm font-medium">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl p-6 shadow-soft border border-slate-100 min-h-[400px]">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
          </div>
        ) : filteredTransactions.length > 0 ? (
          <TransactionList
            transactions={filteredTransactions}
            showActions={true}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <Plus className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-slate-500 font-medium">No transactions found</p>
            <button
              onClick={() => setFilters({ type: 'all', category: 'all', dateRange: 'all' })}
              className="text-mint-600 font-bold text-sm mt-2 hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {isFormOpen && (
        <TransactionForm onClose={() => setIsFormOpen(false)} onSubmit={handleAddTransaction} />
      )}

      {editingTransaction && (
        <TransactionForm
          onClose={() => setEditingTransaction(null)}
          onSubmit={handleUpdateTransaction}
          initialData={editingTransaction}
        />
      )}
    </div>
  );
}
