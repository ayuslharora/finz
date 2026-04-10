import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';

export const useFinanceContext = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinanceContext must be used within a FinanceProvider');
  }
  return context;
};
