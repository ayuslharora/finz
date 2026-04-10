import { useMemo } from 'react';
import { useFinanceContext } from './useFinanceContext';

export const useBudget = () => {
  const { transactions, budget } = useFinanceContext();

  const budgetStats = useMemo(() => {

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const safeBudget = budget || 0;
    const remainingBudget = safeBudget - totalExpenses;

    const percentageUsed = safeBudget > 0
      ? Math.min(Math.round((totalExpenses / safeBudget) * 100), 100)
      : 0;

    const isOverBudget = safeBudget > 0 && totalExpenses > safeBudget;

    return {
      totalExpenses,
      remainingBudget,
      percentageUsed,
      isOverBudget,
      budget: safeBudget
    };
  }, [transactions, budget]);

  return budgetStats;
};
