/**
 * ExpenseTable Component
 * Displays all expenses in a responsive table format
 */

import { Receipt, AlertCircle } from 'lucide-react';
import { Expense } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ExpenseTableProps {
  expenses: Expense[];
  isLoading: boolean;
  error: string | null;
}

// Category color mapping
const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    Food: 'bg-category-food/10 text-category-food border-category-food/20',
    Transport: 'bg-category-transport/10 text-category-transport border-category-transport/20',
    Rent: 'bg-category-rent/10 text-category-rent border-category-rent/20',
    Utilities: 'bg-category-utilities/10 text-category-utilities border-category-utilities/20',
    Entertainment: 'bg-category-entertainment/10 text-category-entertainment border-category-entertainment/20',
    Health: 'bg-category-health/10 text-category-health border-category-health/20',
    Shopping: 'bg-category-shopping/10 text-category-shopping border-category-shopping/20',
    Education: 'bg-category-education/10 text-category-education border-category-education/20',
    Other: 'bg-category-other/10 text-category-other border-category-other/20',
  };
  return colors[category] || colors.Other;
};

// Format currency
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};

// Format date for display
const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const ExpenseTable = ({ expenses, isLoading, error }: ExpenseTableProps) => {
  // Loading skeleton
  const LoadingSkeleton = () => (
    <>
      {[1, 2, 3, 4, 5].map((i) => (
        <TableRow key={i}>
          <TableCell><Skeleton className="h-4 w-20" /></TableCell>
          <TableCell><Skeleton className="h-6 w-24" /></TableCell>
          <TableCell><Skeleton className="h-4 w-16" /></TableCell>
          <TableCell><Skeleton className="h-4 w-32" /></TableCell>
        </TableRow>
      ))}
    </>
  );

  // Empty state
  const EmptyState = () => (
    <TableRow>
      <TableCell colSpan={4} className="h-32 text-center">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <Receipt className="w-10 h-10 opacity-40" />
          <p>No expenses recorded yet</p>
          <p className="text-sm">Add your first expense using the form</p>
        </div>
      </TableCell>
    </TableRow>
  );

  // Error state
  const ErrorState = () => (
    <TableRow>
      <TableCell colSpan={4} className="h-32 text-center">
        <div className="flex flex-col items-center gap-2 text-destructive">
          <AlertCircle className="w-10 h-10 opacity-60" />
          <p>Failed to load expenses</p>
          <p className="text-sm text-muted-foreground">{error}</p>
        </div>
      </TableCell>
    </TableRow>
  );

  return (
    <Card className="shadow-card border-0">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Receipt className="w-5 h-5 text-primary" />
          Expense History
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="rounded-lg border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="font-semibold">Date</TableHead>
                <TableHead className="font-semibold">Category</TableHead>
                <TableHead className="font-semibold text-right">Amount</TableHead>
                <TableHead className="font-semibold">Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <LoadingSkeleton />
              ) : error ? (
                <ErrorState />
              ) : expenses.length === 0 ? (
                <EmptyState />
              ) : (
                expenses.map((expense, index) => (
                  <TableRow 
                    key={`${expense.date}-${index}`}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <TableCell className="font-medium">
                      {formatDate(expense.date)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn(
                          'font-medium border',
                          getCategoryColor(expense.category)
                        )}
                      >
                        {expense.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-semibold tabular-nums">
                      {formatCurrency(expense.amount)}
                    </TableCell>
                    <TableCell className="text-muted-foreground max-w-[200px] truncate">
                      {expense.description}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};
