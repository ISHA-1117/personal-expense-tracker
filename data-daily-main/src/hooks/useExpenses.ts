/**
 * Custom hook for managing expense data
 * Handles fetching, adding, and state management for expenses
 */

import { useState, useCallback, useEffect, useMemo } from 'react';
import { getExpenses, addExpense, getSummary, Expense, CategoryTotal } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface UseExpensesReturn {
  expenses: Expense[];
  total: number;
  count: number;
  categoryTotals: CategoryTotal[];
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
  fetchExpenses: () => Promise<void>;
  fetchSummary: () => Promise<void>;
  submitExpense: (expense: Expense) => Promise<boolean>;
  refreshAll: () => Promise<void>;
}

export const useExpenses = (): UseExpensesReturn => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [serverCategoryTotals, setServerCategoryTotals] = useState<CategoryTotal[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  // Calculate category totals from expenses (fallback if server doesn't provide)
  const calculatedCategoryTotals = useMemo(() => {
    const categoryMap = new Map<string, number>();
    
    expenses.forEach((expense) => {
      const existing = categoryMap.get(expense.category) || 0;
      categoryMap.set(expense.category, existing + expense.amount);
    });

    return Array.from(categoryMap.entries())
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total);
  }, [expenses]);

  // Use server category totals if available, otherwise calculate from expenses
  const categoryTotals = serverCategoryTotals.length > 0 ? serverCategoryTotals : calculatedCategoryTotals;

  // Calculate total from expenses if server doesn't provide
  const calculatedTotal = useMemo(() => {
    return expenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [expenses]);

  const finalTotal = total > 0 ? total : calculatedTotal;

  // Fetch all expenses
  const fetchExpenses = useCallback(async () => {
    try {
      setError(null);
      const data = await getExpenses();
      setExpenses(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch expenses';
      setError(message);
      toast({
        title: 'Error',
        description: 'Failed to load expenses. Is the backend running?',
        variant: 'destructive',
      });
    }
  }, [toast]);

  // Fetch summary (total and category totals)
  const fetchSummary = useCallback(async () => {
    try {
      const data = await getSummary();
      setTotal(data.total);
      if (data.categoryTotals) {
        setServerCategoryTotals(data.categoryTotals);
      }
    } catch (err) {
      console.error('Failed to fetch summary:', err);
      // Not critical - we can calculate from expenses
    }
  }, []);

  // Submit new expense
  const submitExpense = useCallback(async (expense: Expense): Promise<boolean> => {
    setIsSubmitting(true);
    try {
      await addExpense(expense);
      toast({
        title: 'Success',
        description: 'Expense added successfully!',
      });
      // Refresh data after adding
      await Promise.all([fetchExpenses(), fetchSummary()]);
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to add expense';
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [toast, fetchExpenses, fetchSummary]);

  // Refresh all data
  const refreshAll = useCallback(async () => {
    setIsLoading(true);
    await Promise.all([fetchExpenses(), fetchSummary()]);
    setIsLoading(false);
  }, [fetchExpenses, fetchSummary]);

  // Initial load
  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  return {
    expenses,
    total: finalTotal,
    count: expenses.length,
    categoryTotals,
    isLoading,
    isSubmitting,
    error,
    fetchExpenses,
    fetchSummary,
    submitExpense,
    refreshAll,
  };
};
