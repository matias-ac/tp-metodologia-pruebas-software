import React, { useState } from 'react';
import { Filter, ArrowUpDown } from 'lucide-react';
import { Transaction } from '../types';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../data/categories';
import { TransactionCard } from './TransactionCard'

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
            
            return <TransactionCard
                key={ transaction.id }
				transaction={ transaction }
                categoryInfo={ categoryInfo }
                onDeleteTransaction={ onDeleteTransaction }
            />
          })}
        </div>
      )}
    </div>
  );
};
