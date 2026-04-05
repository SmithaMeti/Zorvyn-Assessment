import React, { useContext, useMemo } from 'react';
import { DashboardContext } from '../context/DashboardContext';
import { Award, AlertTriangle, Lightbulb } from 'lucide-react';
import './InsightsView.css';

const InsightsView = () => {
  const { transactions } = useContext(DashboardContext);

  const insightsData = useMemo(() => {
    if (!transactions || transactions.length === 0) return null;

    const expenses = transactions.filter(t => t.type === 'expense');
    
    // Calculate highest spending category
    const categoryTotals = expenses.reduce((acc, current) => {
      acc[current.category] = (acc[current.category] || 0) + current.amount;
      return acc;
    }, {});
    
    let highestCategory = 'None';
    let highestAmount = 0;
    Object.keys(categoryTotals).forEach(cat => {
      if (categoryTotals[cat] > highestAmount) {
        highestAmount = categoryTotals[cat];
        highestCategory = cat;
      }
    });

    // Monthly comparisons (assuming data spans months for mock simplicity)
    const monthTotals = expenses.reduce((acc, t) => {
      const month = t.date.substring(0, 7); // YYYY-MM
      acc[month] = (acc[month] || 0) + t.amount;
      return acc;
    }, {});

    const sortedMonths = Object.keys(monthTotals).sort();
    let monthlyTrend = "Not enough data to determine a trend.";
    
    if (sortedMonths.length >= 2) {
      const lastMonth = monthTotals[sortedMonths[sortedMonths.length - 1]];
      const prevMonth = monthTotals[sortedMonths[sortedMonths.length - 2]];
      
      if (lastMonth > prevMonth) {
        const diff = ((lastMonth - prevMonth) / prevMonth) * 100;
        monthlyTrend = `Your spending increased by ${diff.toFixed(1)}% compared to the previous month.`;
      } else {
        const diff = ((prevMonth - lastMonth) / prevMonth) * 100;
        monthlyTrend = `Great job! Your spending decreased by ${diff.toFixed(1)}% compared to the previous month.`;
      }
    }

    return { highestCategory, highestAmount, monthlyTrend, expensesCount: expenses.length };
  }, [transactions]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (!insightsData || insightsData.expensesCount === 0) {
    return (
      <div className="card insights-container empty-state">
        <Lightbulb size={48} className="text-muted" />
        <h2>No Insights Yet</h2>
        <p className="text-secondary">Add some transactions to generate financial insights.</p>
      </div>
    );
  }

  return (
    <div className="insights-grid">
      <div className="card insight-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="insight-icon danger">
          <AlertTriangle size={24} />
        </div>
        <div className="insight-content">
          <h4>Top Spending Category</h4>
          <p className="insight-value">{insightsData.highestCategory}</p>
          <p className="text-muted">You spent {formatCurrency(insightsData.highestAmount)} in this category.</p>
        </div>
      </div>

      <div className="card insight-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="insight-icon success">
          <Award size={24} />
        </div>
        <div className="insight-content">
          <h4>Monthly Trend</h4>
          <p className="insight-value">Observation</p>
          <p className="text-muted">{insightsData.monthlyTrend}</p>
        </div>
      </div>
      
      <div className="card insight-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <div className="insight-icon accent">
          <Lightbulb size={24} />
        </div>
        <div className="insight-content">
          <h4>Smart Suggestion</h4>
          <p className="insight-value">Optimize {insightsData.highestCategory}</p>
          <p className="text-muted">
            Consider reviewing your {insightsData.highestCategory.toLowerCase()} expenses to increase your savings next month.
          </p>
        </div>
      </div>
    </div>
  );
};

export default InsightsView;
