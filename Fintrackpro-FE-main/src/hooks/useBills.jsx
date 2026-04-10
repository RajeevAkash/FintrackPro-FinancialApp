import React, { useState, useEffect, createContext, useContext } from 'react';
import api from '../api/axios';

const BillsContext = createContext(null);

export function BillsProvider({ children }) {
  const [bills, setBills] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBills = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.get('/api/bills');
      setBills(response.data);
    } catch (err) {
      setError(err.message || 'Failed to load bills');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  const addBill = async (billData, photoFile) => {
    let response;
    if (photoFile) {
      const formData = new FormData();
      Object.entries(billData).forEach(([key, value]) => {
        formData.append(key, value);
      });
      formData.append('photo', photoFile);
      response = await api.post('/api/bills', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    } else {
      response = await api.post('/api/bills', billData);
    }
    setBills((prev) => [...prev, response.data]);
    return response.data;
  };

  const markAsPaid = async (id) => {
    const response = await api.patch(`/api/bills/${id}/pay`);
    setBills((prev) => prev.map((b) => (b.id === id ? response.data : b)));
    return response.data;
  };

  const deleteBill = async (id) => {
    await api.delete(`/api/bills/${id}`);
    setBills((prev) => prev.filter((b) => b.id !== id));
  };

  const getUpcomingBills = () => {
    return bills
      .filter((b) => !b.is_paid)
      .sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
  };

  return (
    <BillsContext.Provider value={{ bills, isLoading, error, addBill, markAsPaid, deleteBill, getUpcomingBills, fetchBills }}>
      {children}
    </BillsContext.Provider>
  );
}

export function useBills() {
  const context = useContext(BillsContext);
  if (!context) {
    throw new Error('useBills must be used within a BillsProvider');
  }
  return context;
}
