import React, { useContext } from 'react';
import { DashboardProvider, DashboardContext } from './context/DashboardContext';
import Sidebar from './components/Sidebar';
import SummaryCards from './components/SummaryCards';
import Charts from './components/Charts';
import TransactionsTable from './components/TransactionsTable';
import TransactionForm from './components/TransactionForm';
import InsightsView from './components/InsightsView';
import './App.css';

const MainContent = () => {
  const { currentView } = useContext(DashboardContext);

  const renderView = () => {
    switch(currentView) {
      case 'dashboard':
        return (
          <div className="view-section animate-fade-in">
            <SummaryCards />
            <Charts />
          </div>
        );
      case 'transactions':
        return (
          <div className="view-section animate-fade-in">
            <TransactionForm />
            <TransactionsTable />
          </div>
        );
      case 'insights':
        return (
          <div className="view-section animate-fade-in">
            <InsightsView />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="main-content">
      <header className="top-header">
        <h1>{currentView}</h1>
      </header>
      <main className="content-area">
        {renderView()}
      </main>
    </div>
  );
};

function App() {
  return (
    <DashboardProvider>
      <div className="app-layout">
        <Sidebar />
        <MainContent />
      </div>
    </DashboardProvider>
  );
}

export default App;
