import React, { useState } from 'react';
import { Trash2, Filter, ArrowUpDown } from 'lucide-react';
import { Transaction } from '../types';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../data/categories';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

export const TransactionList: React.FC<TransactionListProps> = ({ 
  transactions, 
  onDeleteTransaction 
}) => {
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  
  const allCategories = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
  
  const getCategoryInfo = (categoryId: string) => {
    return allCategories.find(cat => cat.id === categoryId) || {
      name: categoryId,
      icon: 'Circle',
      color: 'bg-gray-500'
    };
  };
  
  const filteredTransactions = transactions
    .filter(transaction => {
      if (filter !== 'all' && transaction.type !== filter) return false;
      if (categoryFilter && transaction.category !== categoryFilter) return false;
      return true;
    })
    .sort((a, b) => {
      const multiplier = sortOrder === 'asc' ? 1 : -1;
      if (sortBy === 'date') {
        return multiplier * new Date(a.date).getTime() - new Date(b.date).getTime();
      } else {
        return multiplier * (a.amount - b.amount);
      }
    });
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <h3 className="text-xl font-semibold text-gray-900">
          Historial de Transacciones
        </h3>
        
        <div className="flex flex-wrap gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as 'all' | 'income' | 'expense')}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          >
            <option value="all">Todos</option>
            <option value="income">Ingresos</option>
            <option value="expense">Gastos</option>
          </select>
          
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          >
            <option value="">Todas las categorías</option>
            {allCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          
          <button
            onClick={() => {
              if (sortBy === 'date') {
                setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
              } else {
                setSortBy('date');
                setSortOrder('desc');
              }
            }}
            className="flex items-center space-x-1 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors duration-200"
          >
            <ArrowUpDown className="h-4 w-4" />
            <span>Fecha</span>
          </button>
        </div>
      </div>
      
      {filteredTransactions.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <Filter className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-500 mb-2">
            No hay transacciones
          </h3>
          <p className="text-gray-400">
            {transactions.length === 0 
              ? 'Agrega tu primera transacción para comenzar'
              : 'No hay transacciones que coincidan con los filtros'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTransactions.map((transaction) => {
            const categoryInfo = getCategoryInfo(transaction.category);
            
            return (
              <div
              	data-testid="transaccion"
                key={transaction.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-lg ${categoryInfo.color} bg-opacity-20`}>
                      <div className="h-5 w-5" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium text-gray-900">
                          {transaction.description}
                        </h4>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {categoryInfo.name}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">
                        {new Date(transaction.date).toLocaleDateString('es-ES', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className={`font-bold text-lg ${
                      transaction.type === 'income' 
                        ? 'text-green-600' 
                        : 'text-red-600'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}
                      ${transaction.amount.toLocaleString()}
                    </span>
                    
                    <button
                      onClick={() => onDeleteTransaction(transaction.id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
