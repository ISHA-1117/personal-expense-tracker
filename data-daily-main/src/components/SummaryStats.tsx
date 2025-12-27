/**
 * SummaryStats Component
 * Displays summary cards with total, count, and category breakdown
 */

import { DollarSign, Receipt, TrendingUp, PieChart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { CategoryTotal } from '@/lib/api';

interface SummaryStatsProps {
  total: number;
  count: number;
  categoryTotals: CategoryTotal[];
  isLoading: boolean;
}

// Format currency
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};

// Category color mapping for badges
const getCategoryBgColor = (category: string): string => {
  const colors: Record<string, string> = {
    Food: 'bg-category-food',
    Transport: 'bg-category-transport',
    Rent: 'bg-category-rent',
    Utilities: 'bg-category-utilities',
    Entertainment: 'bg-category-entertainment',
    Health: 'bg-category-health',
    Shopping: 'bg-category-shopping',
    Education: 'bg-category-education',
    Other: 'bg-category-other',
  };
  return colors[category] || colors.Other;
};

export const SummaryStats = ({ total, count, categoryTotals, isLoading }: SummaryStatsProps) => {
  // Calculate average expense
  const average = count > 0 ? total / count : 0;
  
  // Get top category
  const topCategory = categoryTotals.length > 0 
    ? categoryTotals.reduce((max, curr) => curr.total > max.total ? curr : max, categoryTotals[0])
    : null;

  return (
    <div className="space-y-4">
      {/* Main Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Expenses */}
        <Card className="shadow-card border-0 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground overflow-hidden relative">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-20 h-20 bg-primary-foreground rounded-full -translate-y-1/2 translate-x-1/2" />
          </div>
          <CardContent className="p-4 relative">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-primary-foreground/80">Total Expenses</p>
                {isLoading ? (
                  <Skeleton className="h-7 w-24 mt-1 bg-primary-foreground/20" />
                ) : (
                  <p className="text-2xl font-bold">{formatCurrency(total)}</p>
                )}
              </div>
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Total Records */}
        <Card className="shadow-card border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Total Records</p>
                {isLoading ? (
                  <Skeleton className="h-7 w-16 mt-1" />
                ) : (
                  <p className="text-2xl font-bold text-foreground">{count}</p>
                )}
              </div>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <Receipt className="w-5 h-5 text-secondary-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Average Expense */}
        <Card className="shadow-card border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Average</p>
                {isLoading ? (
                  <Skeleton className="h-7 w-20 mt-1" />
                ) : (
                  <p className="text-2xl font-bold text-foreground">{formatCurrency(average)}</p>
                )}
              </div>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-secondary-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Category */}
        <Card className="shadow-card border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Top Category</p>
                {isLoading ? (
                  <Skeleton className="h-7 w-24 mt-1" />
                ) : topCategory ? (
                  <p className="text-lg font-bold text-foreground">{topCategory.category}</p>
                ) : (
                  <p className="text-lg font-bold text-muted-foreground">—</p>
                )}
              </div>
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <PieChart className="w-5 h-5 text-secondary-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Breakdown */}
      {categoryTotals.length > 0 && (
        <Card className="shadow-card border-0">
          <CardContent className="p-4">
            <p className="text-sm font-semibold text-foreground mb-3">Category Breakdown</p>
            <div className="space-y-2">
              {isLoading ? (
                <>
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-6 w-full" />
                </>
              ) : (
                categoryTotals.map((cat) => {
                  const percentage = total > 0 ? (cat.total / total) * 100 : 0;
                  return (
                    <div key={cat.category} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${getCategoryBgColor(cat.category)}`} />
                      <span className="text-sm text-foreground flex-1">{cat.category}</span>
                      <span className="text-sm font-medium text-foreground tabular-nums">
                        {formatCurrency(cat.total)}
                      </span>
                      <span className="text-xs text-muted-foreground w-12 text-right">
                        {percentage.toFixed(1)}%
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
