import React, { useContext, useMemo } from 'react';
import { DashboardContext } from '../context/DashboardContext';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import './Charts.css';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f43f5e'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="label">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="intro" style={{ color: entry.color }}>
            {entry.name}: ${entry.value.toFixed(2)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Charts = () => {
  const { transactions } = useContext(DashboardContext);

  const getChartData = useMemo(() => {
    // Sort transactions by date
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    // Group by date for area chart
    const dailyData = {};
    let rollingBalance = 0; // In a real app, this would start from an initial balance
    
    sorted.forEach(t => {
      const date = t.date;
      if (!dailyData[date]) {
        dailyData[date] = { date, income: 0, expenses: 0 };
      }
      if (t.type === 'income') {
        dailyData[date].income += t.amount;
        rollingBalance += t.amount;
      } else {
        dailyData[date].expenses += t.amount;
        rollingBalance -= t.amount;
      }
      dailyData[date].balance = rollingBalance;
    });

    const areaData = Object.values(dailyData);

    // Group expenses by category for pie chart
    const categoryDataMap = {};
    sorted.filter(t => t.type === 'expense').forEach(t => {
      if (!categoryDataMap[t.category]) {
        categoryDataMap[t.category] = 0;
      }
      categoryDataMap[t.category] += t.amount;
    });

    const pieData = Object.keys(categoryDataMap).map(key => ({
      name: key,
      value: categoryDataMap[key]
    })).sort((a, b) => b.value - a.value);

    return { areaData, pieData };
  }, [transactions]);

  return (
    <div className="charts-container">
      <div className="card chart-card">
        <h3>Cash Flow & Balance Trend</h3>
        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={getChartData.areaData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickMargin={10} />
              <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(value) => `$${value}`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="balance" stroke="#3b82f6" fillOpacity={1} fill="url(#colorBalance)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card chart-card">
        <h3>Spending by Category</h3>
        <div className="chart-wrapper">
          {getChartData.pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={getChartData.pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {getChartData.pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px', color: '#f8fafc' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-chart">
              <p className="text-muted">No expense data to display</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Charts;
