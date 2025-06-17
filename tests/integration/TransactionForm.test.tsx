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
    
    const newTransactionButton = await screen.findByText('Nueva Transacción')
    newTransactionButton.click()
    
    const gastoButton = await screen.findByText('Gasto')
    gastoButton.click()

    const montoInput = await screen.findByTestId('monto')
	await user.type(montoInput, '1000')

	const categorias = await screen.findByTestId('categoria')
	await user.selectOptions(categorias, 'Transporte')

    const descripcion = await screen.findByTestId('descripcion')
    await user.type(descripcion, 'nuevo gasto')

    const agregar = await screen.findByText('Agregar Transacción')
    await user.click(agregar)

	await screen.findByTestId('transaccion')
})

test.todo('puede guardar una transacción en el localStorage')
