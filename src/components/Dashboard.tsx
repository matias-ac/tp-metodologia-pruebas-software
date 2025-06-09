import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Calendar } from 'lucide-react';
import { Transaction } from '../types';
import { calculateTotalBalance, calculateTotalIncome, calculateTotalExpenses } from '../utils/calculations';

interface DashboardProps {
  transactions: Transaction[];
}

export const Dashboard: React.FC<DashboardProps> = ({ transactions }) => {
  const totalBalance = calculateTotalBalance(transactions);
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);
  
  const currentMonth = new Date().toISOString().substring(0, 7);
  const monthlyTransactions = transactions.filter(t => t.date.startsWith(currentMonth));
  const monthlyBalance = calculateTotalBalance(monthlyTransactions);
  const monthlyIncome = calculateTotalIncome(monthlyTransactions);
  const monthlyExpenses = calculateTotalExpenses(monthlyTransactions);
  
  const StatCard: React.FC<{
    title: string;
    value: number;
    icon: React.ReactNode;
    trend?: 'up' | 'down' | 'neutral';
    subtitle?: string;
  }> = ({ title, value, icon, trend = 'neutral', subtitle }) => {
    const getTrendColor = () => {
      switch (trend) {
        case 'up': return 'text-green-600';
        case 'down': return 'text-red-600';
        default: return 'text-gray-600';
      }
    };
    
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className={`text-2xl font-bold ${getTrendColor()}`}>
              ${Math.abs(value).toLocaleString()}
            </p>
            {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
          </div>
          <div className={`p-3 rounded-lg ${
            trend === 'up' ? 'bg-green-100 text-green-600' :
            trend === 'down' ? 'bg-red-100 text-red-600' :
            'bg-gray-100 text-gray-600'
          }`}>
            {icon}
          </div>
        </div>
      </div>
    );
  };
  
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h2>
        <p className="text-gray-600">Resumen de tus finanzas personales</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Balance Total"
          value={totalBalance}
          icon={<DollarSign className="h-6 w-6" />}
          trend={totalBalance >= 0 ? 'up' : 'down'}
          subtitle="Todos los periodos"
        />
        
        <StatCard
          title="Ingresos Totales"
          value={totalIncome}
          icon={<TrendingUp className="h-6 w-6" />}
          trend="up"
          subtitle="Todos los periodos"
        />
        
        <StatCard
          title="Gastos Totales"
          value={totalExpenses}
          icon={<TrendingDown className="h-6 w-6" />}
          trend="down"
          subtitle="Todos los periodos"
        />
        
        <StatCard
          title="Balance Mensual"
          value={monthlyBalance}
          icon={<Calendar className="h-6 w-6" />}
          trend={monthlyBalance >= 0 ? 'up' : 'down'}
          subtitle="Mes actual"
        />
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumen Mensual</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-green-600 font-medium">Ingresos</p>
            <p className="text-xl font-bold text-green-700">${monthlyIncome.toLocaleString()}</p>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <p className="text-sm text-red-600 font-medium">Gastos</p>
            <p className="text-xl font-bold text-red-700">${monthlyExpenses.toLocaleString()}</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-600 font-medium">Ahorro</p>
            <p className={`text-xl font-bold ${monthlyBalance >= 0 ? 'text-blue-700' : 'text-red-700'}`}>
              ${Math.abs(monthlyBalance).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};