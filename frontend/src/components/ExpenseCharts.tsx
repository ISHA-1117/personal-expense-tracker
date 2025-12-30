/**
 * ExpenseCharts Component
 * Displays pie chart for categories and bar chart for expenses over time
 */

import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { PieChart as PieChartIcon, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Expense, CategoryTotal } from '@/lib/api';

interface ExpenseChartsProps {
  expenses: Expense[];
  categoryTotals: CategoryTotal[];
  isLoading: boolean;
}

// Category colors for charts (HSL values from design system)
const CATEGORY_COLORS: Record<string, string> = {
  Food: '#f97316',
  Transport: '#0ea5e9',
  Rent: '#a855f7',
  Utilities: '#f59e0b',
  Entertainment: '#ec4899',
  Health: '#22c55e',
  Shopping: '#ef4444',
  Education: '#06b6d4',
  Other: '#6b7280',
};

// Format currency for tooltips
const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(value);
};

// Custom tooltip for pie chart
const CustomPieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="font-semibold text-foreground">{data.category}</p>
        <p className="text-sm text-muted-foreground">{formatCurrency(data.total)}</p>
        <p className="text-xs text-muted-foreground">{data.percentage.toFixed(1)}%</p>
      </div>
    );
  }
  return null;
};

// Custom tooltip for bar chart
const CustomBarTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="font-semibold text-foreground">{label}</p>
        <p className="text-sm text-primary">{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export const ExpenseCharts = ({ expenses, categoryTotals, isLoading }: ExpenseChartsProps) => {
  // Prepare pie chart data with percentages
  const pieData = useMemo(() => {
    const total = categoryTotals.reduce((sum, cat) => sum + cat.total, 0);
    return categoryTotals.map((cat) => ({
      ...cat,
      percentage: total > 0 ? (cat.total / total) * 100 : 0,
      color: CATEGORY_COLORS[cat.category] || CATEGORY_COLORS.Other,
    }));
  }, [categoryTotals]);

  // Prepare bar chart data - group expenses by date
  const barData = useMemo(() => {
    const dateMap = new Map<string, number>();
    
    expenses.forEach((expense) => {
      const existing = dateMap.get(expense.date) || 0;
      dateMap.set(expense.date, existing + expense.amount);
    });

    // Sort by date and take last 10 entries
    const sorted = Array.from(dateMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-10)
      .map(([date, amount]) => ({
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        amount,
      }));

    return sorted;
  }, [expenses]);

  // Loading state
  if (isLoading) {
    return (
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="shadow-card border-0">
          <CardHeader className="pb-2">
            <Skeleton className="h-5 w-40" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-[250px] w-full rounded-lg" />
          </CardContent>
        </Card>
        <Card className="shadow-card border-0">
          <CardHeader className="pb-2">
            <Skeleton className="h-5 w-40" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-[250px] w-full rounded-lg" />
          </CardContent>
        </Card>
      </div>
    );
  }

  // Empty state
  if (expenses.length === 0) {
    return (
      <Card className="shadow-card border-0">
        <CardContent className="p-8 text-center">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <BarChart3 className="w-12 h-12 opacity-40" />
            <p className="font-medium">No data to display</p>
            <p className="text-sm">Add some expenses to see charts</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {/* Pie Chart - Category Distribution */}
      <Card className="shadow-card border-0">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <PieChartIcon className="w-4 h-4 text-primary" />
            Spending by Category
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="total"
                >
                  {pieData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color}
                      stroke="transparent"
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-3 mt-2">
            {pieData.slice(0, 5).map((cat) => (
              <div key={cat.category} className="flex items-center gap-1.5">
                <div 
                  className="w-2.5 h-2.5 rounded-full" 
                  style={{ backgroundColor: cat.color }}
                />
                <span className="text-xs text-muted-foreground">{cat.category}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bar Chart - Expenses Over Time */}
      <Card className="shadow-card border-0">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-primary" />
            Expenses Over Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  tickLine={false}
                  axisLine={{ stroke: 'hsl(var(--border))' }}
                />
                <YAxis 
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'hsl(var(--muted))' }} />
                <Bar 
                  dataKey="amount" 
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
