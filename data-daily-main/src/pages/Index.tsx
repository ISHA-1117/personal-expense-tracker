/**
 * Personal Expense Tracker - Main Dashboard
 * A clean, responsive expense tracking application with charts and insights
 */

import { RefreshCw, Wallet } from 'lucide-react';
import { useExpenses } from '@/hooks/useExpenses';
import { SummaryStats } from '@/components/SummaryStats';
import { ExpenseCharts } from '@/components/ExpenseCharts';
import { ExpenseForm } from '@/components/ExpenseForm';
import { ExpenseTable } from '@/components/ExpenseTable';
import { Button } from '@/components/ui/button';

const Index = () => {
  const {
    expenses,
    total,
    count,
    categoryTotals,
    isLoading,
    isSubmitting,
    error,
    submitExpense,
    refreshAll,
  } = useExpenses();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Wallet className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  Expense Tracker
                </h1>
                <p className="text-sm text-muted-foreground">
                  Track your spending
                </p>
              </div>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={refreshAll}
              disabled={isLoading}
              className="gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Summary Stats Section */}
        <section className="animate-slide-up">
          <SummaryStats
            total={total}
            count={count}
            categoryTotals={categoryTotals}
            isLoading={isLoading}
          />
        </section>

        {/* Charts Section */}
        <section className="animate-slide-up" style={{ animationDelay: '100ms' }}>
          <ExpenseCharts
            expenses={expenses}
            categoryTotals={categoryTotals}
            isLoading={isLoading}
          />
        </section>

        {/* Main Grid - Form and Table */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Form Section */}
          <section className="lg:col-span-1 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <ExpenseForm
              onSubmit={submitExpense}
              isSubmitting={isSubmitting}
            />
          </section>

          {/* Table Section */}
          <section className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '300ms' }}>
            <ExpenseTable
              expenses={expenses}
              isLoading={isLoading}
              error={error}
            />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card/50 mt-auto">
        <div className="container mx-auto px-4 py-4">
          <p className="text-sm text-muted-foreground text-center">
            Personal Expense Tracker • Built with React
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
