import React from 'react'
import { Trash2 } from 'lucide-react'

import { Transaction } from '../types';

interface TransactionCardProps {
	transaction: Transaction,
    categoryInfo: {
        name: string,
		icon: string,
        color: string
    },
    onDeleteTransaction: (id: string) => void
}

export const TransactionCard: React.FC<TransactionCardProps> = ({ 
    transaction,
    categoryInfo,
    onDeleteTransaction }) => {
    return (
    	<div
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
    )
}
