import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import App from '../../src/App';


test('Entrar a la app y ver el historial de transacciones', async () => {
  const user = userEvent.setup();
  render(<App />);

  // 1. Ir a la sección de transacciones
  const transactionsViewButton = screen.getByText('Transacciones');
  await user.click(transactionsViewButton);

  const transactionList = screen.getByText('Historial de Transacciones');
expect(transactionList).toBeInTheDocument();

});

test('Agregar una transaccion y que se vea el balance total en Dashboard', async () => {
    const user = userEvent.setup()
    render(<App />)

    const transactionsViewButton = screen.getByText('Transacciones')
    transactionsViewButton.click()

    const newTransactionButton = await screen.findByText('Nueva Transacción')
    newTransactionButton.click()

    const incomeButton = await screen.findByText('Ingreso')
    incomeButton.click()

    const amountInput = await screen.findByTestId('newTransactionAmount')
    await user.type(amountInput, '350')


    const categorySelector = await screen.findByTestId('newTransactionCategory')
    await user.selectOptions(categorySelector, 'Salario')

    const descriptionInput = await screen.findByTestId('newTransactionDescription')
    await user.type(descriptionInput, 'Cobre el salario')

    const addTransactionButton = await screen.findByText('Agregar Transacción')
    await user.click(addTransactionButton)

    const dashboardViewButton = screen.getByText('Dashboard')
    dashboardViewButton.click()

    const balance = screen.getByText(/350/, { exact: false });
expect(balance).toBeInTheDocument();
 
    
})
