import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Dashboard } from '../Dashboard';
import { Transaction } from '../../types';

const mockTransactions: Transaction[] = [];

test('muestra el título Dashboard', () => {
  render(<Dashboard transactions={mockTransactions} />);
  expect(screen.getByText('Dashboard')).toBeInTheDocument();
});