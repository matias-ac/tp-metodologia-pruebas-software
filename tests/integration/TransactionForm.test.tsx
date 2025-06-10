// @vitest-environment jsdom

import React from 'react'
import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import App from '../../src/App.tsx'

test('TransactionForm puede agregar una transacción a TransactionList', async () => {
    const user = userEvent.setup()
    render(<App />)
	//const transactionsViewButton = screen.getByTestId('transactionsView')
   	const transactionsViewButton = screen.getByText('Transacciones') 
    transactionsViewButton.click()
    
    const newTransactionButton = await screen.findByTestId('newTransaction')
    newTransactionButton.click()
    
    const gastoButton = await screen.findByTestId('gasto')
    gastoButton.click()

    const montoInput = await screen.findByTestId('monto')
	await user.type(montoInput, '1000')

	const categorias = await screen.findByTestId('categorias')
	await user.selectOptions(categorias, 'Transporte')

    const descripcion = await screen.findByTestId('descripcion')
    await user.type(descripcion, 'test description')

    const agregar = await screen.findByTestId('agregarTransaccion')
    await user.click(agregar)


	await screen.findByTestId('transaccion')
})
