
import React, { useState, useEffect, createContext, useContext } from 'react';
import api from '../api/axios';

const TransactionsContext = createContext(null);

export function TransactionsProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTransactions = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.get('/api/transactions');
      setTransactions(response.data.transactions ?? []);
    } catch (err) {
      setError(err.message || 'Failed to load transactions');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const addTransaction = async (transaction) => {
    const response = await api.post('/api/transactions', transaction);
    setTransactions((prev) => [response.data, ...prev]);
    return response.data;
  };

  const deleteTransaction = async (id) => {
    await api.delete(`/api/transactions/${id}`);
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTransaction = async (id, updates) => {
    const response = await api.put(`/api/transactions/${id}`, updates);
    setTransactions((prev) => prev.map((t) => (t.id === id ? response.data : t)));
    return response.data;
  };

  const getBalance = () => {
    return transactions.reduce((acc, curr) => {
      return curr.type === 'income'
        ? acc + Math.abs(curr.amount)
        : acc - Math.abs(curr.amount);
    }, 0);
  };

  const getMonthlyIncome = () => {
    return transactions
      .filter((t) => t.type === 'income')
      .reduce((acc, curr) => acc + curr.amount, 0);
  };

  const getMonthlyExpenses = () => {
    return transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, curr) => acc + Math.abs(curr.amount), 0);
  };

  return (
    <TransactionsContext.Provider
      value={{
        transactions,
        isLoading,
        error,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        getBalance,
        getMonthlyIncome,
        getMonthlyExpenses,
        fetchTransactions,
      }}
    >
      {children}
    </TransactionsContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionsContext);
  if (!context) {
    throw new Error('useTransactions must be used within a TransactionsProvider');
  }
  return context;
}