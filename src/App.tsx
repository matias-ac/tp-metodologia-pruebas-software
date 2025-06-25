import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { Transaction } from './types';
import { saveTransactions, loadTransactions, exportTransactions } from './utils/storage';

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeView, setActiveView] = useState<'dashboard' | 'transactions'>('dashboard');

  useEffect(() => {
    const savedTransactions = loadTransactions();
    setTransactions(savedTransactions);
  }, []);

  const handleAddTransaction = (transactionData: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newTransaction: Transaction = {
      ...transactionData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };

    const updatedTransactions = [...transactions, newTransaction];
    setTransactions(updatedTransactions);
    saveTransactions(updatedTransactions);
  };

  const handleDeleteTransaction = (id: string) => {
    const updatedTransactions = transactions.filter(t => t.id !== id);
    setTransactions(updatedTransactions);
    saveTransactions(updatedTransactions);
  };

  const handleExport = () => {
    exportTransactions(transactions);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header onExport={handleExport} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <nav className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm border border-gray-100">
            <button
              onClick={() => setActiveView('dashboard')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${activeView === 'dashboard'
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
            >
              Dashboard
            </button>
            <button
              data-testid="transactionsViewButton"
              onClick={() => setActiveView('transactions')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${activeView === 'transactions'
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
            >
              Transacciones
            </button>
          </nav>
        </div>

        <div className="space-y-8">
          {activeView === 'dashboard' ? (
            <Dashboard transactions={transactions} />
          ) : (
            <>
              <TransactionForm onAddTransaction={handleAddTransaction} />
              <TransactionList
                transactions={transactions}
                onDeleteTransaction={handleDeleteTransaction}
              />
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
