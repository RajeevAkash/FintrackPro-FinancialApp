import React, { useState, useEffect, createContext, useContext } from 'react';
import api from '../api/axios';

const GoalsContext = createContext(null);

export function GoalsProvider({ children }) {
  const [goals, setGoals] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchGoals = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.get('/api/goals');
      setGoals(response.data);
    } catch (err) {
      setError(err.message || 'Failed to load goals');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const addGoal = async (goal) => {
    const response = await api.post('/api/goals', goal);
    setGoals((prev) => [...prev, response.data]);
    return response.data;
  };

  const updateGoalProgress = async (id, amount) => {
    const response = await api.patch(`/api/goals/${id}/progress`, { amount_added: amount });
    setGoals((prev) => prev.map((g) => (g.id === id ? response.data : g)));
    return response.data;
  };

  const deleteGoal = async (id) => {
    await api.delete(`/api/goals/${id}`);
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  return (
    <GoalsContext.Provider value={{ goals, isLoading, error, addGoal, updateGoalProgress, deleteGoal, fetchGoals }}>
      {children}
    </GoalsContext.Provider>
  );
}

export function useGoals() {
  const context = useContext(GoalsContext);
  if (!context) {
    throw new Error('useGoals must be used within a GoalsProvider');
  }
  return context;
}
