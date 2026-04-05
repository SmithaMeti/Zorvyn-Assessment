import React, { useContext, useState, useMemo } from 'react';
import { DashboardContext } from '../context/DashboardContext';
import { Trash2, Search, ArrowUpDown } from 'lucide-react';
import { categories } from '../mockData';
import './TransactionsTable.css';

const TransactionsTable = () => {
  const { transactions, role, deleteTransaction } = useContext(DashboardContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedTransactions = useMemo(() => {
    let result = transactions.filter(t => {
      const matchSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchType = filterType === 'all' || t.type === filterType;
      const matchCategory = filterCategory === 'all' || t.category === filterCategory;
      return matchSearch && matchType && matchCategory;
    });

    result.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    return result;
  }, [transactions, searchTerm, filterType, filterCategory, sortConfig]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="card transactions-card">
      <div className="filters-bar">
        <div className="search-box">
          <Search size={18} className="text-muted" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="table-responsive">
        <table className="transactions-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('date')}>
                Date {sortConfig.key === 'date' && <ArrowUpDown size={14} />}
              </th>
              <th>Description</th>
              <th onClick={() => handleSort('category')}>
                Category {sortConfig.key === 'category' && <ArrowUpDown size={14} />}
              </th>
              <th onClick={() => handleSort('amount')} className="text-right">
                Amount {sortConfig.key === 'amount' && <ArrowUpDown size={14} />}
              </th>
              {role === 'admin' && <th className="text-center">Action</th>}
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedTransactions.length > 0 ? (
              filteredAndSortedTransactions.map(tx => (
                <tr key={tx.id} className="animate-fade-in">
                  <td>{tx.date}</td>
                  <td>{tx.description}</td>
                  <td>
                    <span className="badge" style={{
                      backgroundColor: tx.type === 'income' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                      color: tx.type === 'income' ? 'var(--success)' : 'var(--accent-primary)'
                    }}>
                      {tx.category}
                    </span>
                  </td>
                  <td className={`text-right ${tx.type === 'income' ? 'text-success' : 'text-primary'}`}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                  {role === 'admin' && (
                    <td className="text-center">
                      <button 
                        className="btn-icon danger" 
                        onClick={() => deleteTransaction(tx.id)}
                        title="Delete Transaction"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={role === 'admin' ? 5 : 4} className="text-center text-muted py-4">
                  No transactions found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsTable;
