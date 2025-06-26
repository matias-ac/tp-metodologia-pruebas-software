
// @vitest-environment jsdom

import { expect, test } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';

import App from '../../src/App.tsx';

test('el botón de trash de TransactionCard elimina la transacción de TransactionList', async () => {
  const user = userEvent.setup();
  render(<App />);

  const transactionsViewButton = screen.getByText('Transacciones');
  transactionsViewButton.click();

  const newTransactionButton = await screen.findByTestId('newTransaction');
  newTransactionButton.click();

  const expenseButton = await screen.findByTestId('expenseButton');
  expenseButton.click();

  const amountInput = await screen.findByTestId('newTransactionAmount');
  await user.type(amountInput, '1000');

  const categorySelector = await screen.findByTestId('newTransactionCategory');
  await user.selectOptions(categorySelector, 'Transporte');

  const description = await screen.findByTestId('newTransactionDescription');
  await user.type(description, 'test description');

  const addTransactionButton = await screen.findByTestId('addTransactionButton');
  await user.click(addTransactionButton);

  await screen.findByTestId('transaction');
  await screen.findByText('test description');

  const trashButton = screen.getByTestId('transactionTrashButton');
  await user.click(trashButton);

  await waitFor(() => {
    expect(screen.queryByText('test description')).not.toBeInTheDocument();
  });
});
