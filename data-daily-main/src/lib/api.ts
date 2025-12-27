/**
 * API service for expense tracker
 * Handles all communication with the Flask/FastAPI backend
 */

import axios from 'axios';

// Base URL for the backend API
const API_BASE_URL = 'http://localhost:5000';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types for expense data
export interface Expense {
  date: string;
  category: string;
  amount: number;
  description: string;
}

export interface CategoryTotal {
  category: string;
  total: number;
}

export interface ExpenseSummary {
  total: number;
  count?: number;
  categoryTotals?: CategoryTotal[];
}

/**
 * Fetch all expenses from the backend
 */
export const getExpenses = async (): Promise<Expense[]> => {
  const response = await api.get<Expense[]>('/expenses');
  return response.data;
};

/**
 * Add a new expense to the backend
 */
export const addExpense = async (expense: Expense): Promise<{ message: string }> => {
  const response = await api.post<{ message: string }>('/add-expense', expense);
  return response.data;
};

/**
 * Fetch expense summary (total amount)
 */
export const getSummary = async (): Promise<ExpenseSummary> => {
  const response = await api.get<ExpenseSummary>('/summary');
  return response.data;
};

// Export categories for use in form
export const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Rent',
  'Utilities',
  'Entertainment',
  'Health',
  'Shopping',
  'Education',
  'Other',
] as const;

export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];
