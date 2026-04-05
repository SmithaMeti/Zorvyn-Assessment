import React, { useContext } from 'react';
import { DashboardContext } from '../context/DashboardContext';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import './SummaryCards.css';

const SummaryCards = () => {
  const { getSummary } = useContext(DashboardContext);
  const { income, expenses, total } = getSummary();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="summary-cards">
      <div className="card summary-card">
        <div className="card-header">
          <h3>Total Balance</h3>
          <div className="icon-wrapper accent">
            <DollarSign size={20} />
          </div>
        </div>
        <p className="amount" style={{ color: total < 0 ? 'var(--danger)' : 'var(--text-primary)' }}>
          {formatCurrency(total)}
        </p>
      </div>

      <div className="card summary-card">
        <div className="card-header">
          <h3>Income</h3>
          <div className="icon-wrapper success">
            <TrendingUp size={20} />
          </div>
        </div>
        <p className="amount">{formatCurrency(income)}</p>
      </div>

      <div className="card summary-card">
        <div className="card-header">
          <h3>Expenses</h3>
          <div className="icon-wrapper danger">
            <TrendingDown size={20} />
          </div>
        </div>
        <p className="amount">{formatCurrency(expenses)}</p>
      </div>
    </div>
  );
};

export default SummaryCards;
