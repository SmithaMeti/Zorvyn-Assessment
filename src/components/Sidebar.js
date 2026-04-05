import React, { useContext } from 'react';
import { DashboardContext } from '../context/DashboardContext';
import { LayoutDashboard, Wallet, PieChart, Shield, ShieldAlert } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const { currentView, setCurrentView, role, setRole } = useContext(DashboardContext);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Wallet },
    { id: 'insights', label: 'Insights', icon: PieChart },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon"></div>
        <h2>FinDash</h2>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${currentView === item.id ? 'active' : ''}`}
            onClick={() => setCurrentView(item.id)}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="role-switcher card glass">
          <div className="role-info">
            {role === 'admin' ? <Shield size={18} className="text-warning"/> : <ShieldAlert size={18} className="text-secondary"/>}
            <span>Current Role: <strong>{role}</strong></span>
          </div>
          <button 
            className="btn btn-outline"
            onClick={() => setRole(role === 'admin' ? 'viewer' : 'admin')}
          >
            Switch to {role === 'admin' ? 'Viewer' : 'Admin'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
