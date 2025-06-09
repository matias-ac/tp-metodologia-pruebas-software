import { Transaction, MonthlyBalance } from '../types';

export const calculateTotalBalance = (transactions: Transaction[]): number => {
  return transactions.reduce((total, transaction) => {
    return transaction.type === 'income' 
      ? total + transaction.amount 
      : total - transaction.amount;
  }, 0);
};

export const calculateTotalIncome = (transactions: Transaction[]): number => {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((total, t) => total + t.amount, 0);
};

export const calculateTotalExpenses = (transactions: Transaction[]): number => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((total, t) => total + t.amount, 0);
};

export const getMonthlyBalances = (transactions: Transaction[]): MonthlyBalance[] => {
  const monthlyData: { [key: string]: MonthlyBalance } = {};
  
  transactions.forEach(transaction => {
    const month = transaction.date.substring(0, 7); // YYYY-MM
    
    if (!monthlyData[month]) {
      monthlyData[month] = {
        month,
        income: 0,
        expenses: 0,
        balance: 0
      };
    }
    
    if (transaction.type === 'income') {
      monthlyData[month].income += transaction.amount;
    } else {
      monthlyData[month].expenses += transaction.amount;
    }
  });
  
  // Calculate balance for each month
  Object.values(monthlyData).forEach(month => {
    month.balance = month.income - month.expenses;
  });
  
  return Object.values(monthlyData).sort((a, b) => b.month.localeCompare(a.month));
};