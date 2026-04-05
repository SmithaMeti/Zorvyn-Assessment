import React, { createContext, useState, useEffect } from 'react';
import { initialTransactions } from '../mockData';

export const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  // Load from LocalStorage if available, else initial data
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  // Role can be 'viewer' or 'admin'
  const [role, setRole] = useState('viewer');
  
  // Navigation View ('dashboard', 'transactions', 'insights')
  const [currentView, setCurrentView] = useState('dashboard');

  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (newTransaction) => {
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
  };

  const getSummary = () => {
    const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    return {
      income,
      expenses,
      total: income - expenses,
    };
  };

  return (
    <DashboardContext.Provider value={{
      transactions,
      addTransaction,
      deleteTransaction,
      role,
      setRole,
      currentView,
      setCurrentView,
      getSummary,
    }}>
      {children}
    </DashboardContext.Provider>
  );
};
