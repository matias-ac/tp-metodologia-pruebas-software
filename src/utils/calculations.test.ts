import '@testing-library/jest-dom';
import { expect, test } from 'vitest';

import { Transaction } from '../types';
import { calculateTotalBalance, calculateTotalExpenses } from './calculations';

test('retorna en 75 cuando recibe una lista de transacciones que solo tiene 2 gastos de 35 y 40', () => {
  const transactions: Transaction[] = [
    {
      id: '',
      type: 'expense',
      amount: 35,
      category: '',
      description: '',
      date: '',
      createdAt: ''
    },
    {
      id: '',
      type: 'expense',
      amount: 40,
      category: '',
      description: '',
      date: '',
      createdAt: ''
    }
  ];
  expect(calculateTotalExpenses(transactions)).toEqual(75);
});

test('retorna con decimal el total', () => {
  const transactions: Transaction[] = [
    {
      id: '',
      type: 'income',
      amount: 9.75,
      category: '',
      description: '',
      date: '',
      createdAt: ''
    }
  ];
  expect(calculateTotalBalance(transactions)).toEqual(9.75);
});
