import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { fetchExchangeRates } from '../services/api';

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem('finance_budget');
    return saved ? JSON.parse(saved) : null;
  });


  const [baseCurrency, setBaseCurrency] = useState(() => {
    return localStorage.getItem('finance_currency') || 'INR';
  });

  const [rates, setRates] = useState(null);
  const [ratesLoading, setRatesLoading] = useState(false);


  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finance_budget', JSON.stringify(budget));
  }, [budget]);

  useEffect(() => {
    localStorage.setItem('finance_currency', baseCurrency);
  }, [baseCurrency]);

  useEffect(() => {
    const getRates = async () => {
      setRatesLoading(true);
      const data = await fetchExchangeRates('INR');
      if (data && data.rates) {
        setRates(data.rates);
      }
      setRatesLoading(false);
    };
    getRates();
  }, []);

  const addTransaction = (transactionData) => {
    const newTransaction = {
      ...transactionData,
      id: uuidv4(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(prev =>
      prev.map(t => t.id === id ? { ...t, ...updatedData } : t)
    );
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateBudget = (newBudget) => {
    setBudget(newBudget);
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        budget,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        updateBudget,
        baseCurrency,
        setBaseCurrency,
        rates,
        ratesLoading
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};
