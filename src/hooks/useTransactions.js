import { useState, useMemo } from 'react';
import { useFinanceContext } from './useFinanceContext';
import { isWithinInterval, parseISO } from 'date-fns';

export const useTransactions = () => {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useFinanceContext();

  const [filterQuery, setFilterQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [dateRange, setDateRange] = useState({ start: null, end: null });

  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  const filteredAndSortedTransactions = useMemo(() => {
    let result = [...transactions];

    if (filterQuery) {
      const lowerQuery = filterQuery.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(lowerQuery) ||
        (t.notes && t.notes.toLowerCase().includes(lowerQuery))
      );
    }

    if (filterCategory !== 'All') {
      result = result.filter(t => t.category === filterCategory);
    }

    if (filterType !== 'All') {
      result = result.filter(t => t.type === filterType.toLowerCase());
    }

    if (dateRange.start && dateRange.end) {
      result = result.filter(t => {
        try {
          return isWithinInterval(parseISO(t.date), {
            start: dateRange.start,
            end: dateRange.end
          });
        } catch (e) { return true; }
      });
    }

    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'amount') {
        comparison = Number(a.amount) - Number(b.amount);
      } else if (sortBy === 'category') {
        comparison = a.category.localeCompare(b.category);
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [transactions, filterQuery, filterCategory, filterType, dateRange, sortBy, sortOrder]);

  return {
    transactions: filteredAndSortedTransactions,
    rawTransactions: transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,

    setFilterQuery,
    setFilterCategory,
    setFilterType,
    setDateRange,

    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder
  };
};
