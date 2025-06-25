// @vitest-environment jsdom

import { expect, test } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom';

import App from '../../src/App.tsx'

test('TransactionForm puede agregar una transacción a TransactionList', async () => {
    const user = userEvent.setup()
    render(<App />)

    const transactionsViewButton = screen.getByText('Transacciones')
    transactionsViewButton.click()

    const newTransactionButton = await screen.findByText('Nueva Transacción')
    newTransactionButton.click()

    const expenseButton = await screen.findByText('Gasto')
    expenseButton.click()

    const amountInput = await screen.findByTestId('newTransactionAmount')
    await user.type(amountInput, '1000')

    const categorySelector = await screen.findByTestId('newTransactionCategory')
    await user.selectOptions(categorySelector, 'Transporte')

    const descriptionInput = await screen.findByTestId('newTransactionDescription')
    await user.type(descriptionInput, 'nuevo gasto')

    const addTransactionButton = await screen.findByText('Agregar Transacción')
    await user.click(addTransactionButton)

    const transactionList = screen.getByTestId('transactionList')
    const transaction = within(transactionList).getByTestId('transaction')

    expect(transaction).toBeInTheDocument()
})

test.todo('TransactionForm puede guardar una transacción en el localStorage de un navegador')
