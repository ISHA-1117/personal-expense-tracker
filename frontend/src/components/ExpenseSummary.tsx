/**
 * ExpenseSummary Component
 * Displays the total expense amount in a prominent card
 */

import { DollarSign, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface ExpenseSummaryProps {
  total: number;
  isLoading: boolean;
  expenseCount: number;
}

export const ExpenseSummary = ({ total, isLoading, expenseCount }: ExpenseSummaryProps) => {
  // Format currency
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <Card className="shadow-card border-0 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground overflow-hidden relative">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-40 h-40 bg-primary-foreground rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary-foreground rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>
      
      <CardContent className="p-6 relative">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-primary-foreground/80">
              Total Expenses
            </p>
            
            {isLoading ? (
              <Skeleton className="h-10 w-40 bg-primary-foreground/20" />
            ) : (
              <h2 className="text-4xl font-bold tracking-tight animate-fade-in">
                {formatCurrency(total)}
              </h2>
            )}
            
            <p className="text-sm text-primary-foreground/70 mt-2">
              {isLoading ? (
                <Skeleton className="h-4 w-24 bg-primary-foreground/20" />
              ) : (
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {expenseCount} expense{expenseCount !== 1 ? 's' : ''} recorded
                </span>
              )}
            </p>
          </div>
          
          <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <DollarSign className="w-8 h-8" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
