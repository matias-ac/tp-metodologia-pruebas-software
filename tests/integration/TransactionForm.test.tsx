// @vitest-environment jsdom

import { expect, test } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom';
import puppeteer from 'puppeteer'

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

test(
    'TransactionFrom guarda una transacción en el localStorage de un navegador',
    { timeout: 25000 },
    async () => {
        const testTransaction = {
            type: 'expense',
            amount: 1000,
            category: 'transport',
            description: 'test',
        };

        const browser = await puppeteer.launch({ headless: true });

        const page = await browser.newPage();

        await page.goto('http://localhost:5173', { waitUntil: 'load' });
        await page.click('[data-testid="transactionsViewButton"]');

        await page.click('[data-testid="newTransaction"]');

        await page.waitForSelector('[data-testid="expenseButton"]');
        await page.click('[data-testid="expenseButton"]');
        await page.type(
            '[data-testid="newTransactionAmount"]',
            testTransaction.amount.toString(),
            {
                delay: 100,
            },
        );
        await page.select(
            '[data-testid="newTransactionCategory"]',
            testTransaction.category,
        );
        await page.type(
            '[data-testid="newTransactionDescription"]',
            testTransaction.description,
        );
        await page.click('[data-testid="addTransactionButton"]');

        const localhostTransaction = await page.evaluate(() => {
            const data = localStorage.getItem('expense-tracker-transactions');
            const transactions = JSON.parse(data || '');
            console.log({ transactions });

            return transactions[0];
        });

        await browser.close();

        expect(1000).toEqual(localhostTransaction.amount);
    },
);
