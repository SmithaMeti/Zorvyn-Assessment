import React, { useState, useContext } from 'react';
import { DashboardContext } from '../context/DashboardContext';
import { categories } from '../mockData';
import { PlusCircle, X } from 'lucide-react';
import './TransactionForm.css';

const TransactionForm = () => {
  const { addTransaction, role } = useContext(DashboardContext);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'expense',
    category: categories[0],
    date: new Date().toISOString().split('T')[0]
  });

  if (role !== 'admin') return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount) return;

    addTransaction({
      id: `tx-${Date.now()}`,
      ...formData,
      amount: parseFloat(formData.amount)
    });
    
    setIsOpen(false);
    setFormData({
      description: '',
      amount: '',
      type: 'expense',
      category: categories[0],
      date: new Date().toISOString().split('T')[0]
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="transaction-form-wrapper">
      {!isOpen ? (
        <button className="btn btn-primary" onClick={() => setIsOpen(true)}>
          <PlusCircle size={18} />
          <span>Add Transaction</span>
        </button>
      ) : (
        <div className="card form-card animate-fade-in">
          <div className="form-header">
            <h3>New Transaction</h3>
            <button className="btn-icon" onClick={() => setIsOpen(false)}>
              <X size={18} />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="transaction-form">
            <div className="form-row">
              <div className="form-group">
                <label>Type</label>
                <select name="type" value={formData.type} onChange={handleChange}>
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date</label>
                <input 
                  type="date" 
                  name="date" 
                  value={formData.date} 
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <input 
                type="text" 
                name="description" 
                placeholder="What was this for?" 
                value={formData.description} 
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Amount</label>
                <input 
                  type="number" 
                  name="amount" 
                  placeholder="0.00" 
                  step="0.01" 
                  min="0"
                  value={formData.amount} 
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select name="category" value={formData.category} onChange={handleChange}>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-footer">
              <button type="button" className="btn btn-outline" onClick={() => setIsOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save Transaction
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default TransactionForm;
