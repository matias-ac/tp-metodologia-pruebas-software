import { describe, expect, test } from 'vitest'

import { calculateTotalIncome } from './calculations'
import { Transaction } from '../types'

describe('calculateTotalIncome:', () => {

    test('retorna 0 cuando recibe una lista de transacciones vacía', () => {
        const emptyTransactionsList: Transaction[] = []
        expect( calculateTotalIncome(emptyTransactionsList) ).toEqual(0)
    })

    test('retorna 0 cuando recibe una lista de transacciones que sólo contiene 2 gastos', () => {
        const transactions: Transaction[] = [    
            {
                id: '',
                type: 'expense',
                amount: 50,
                category: '',
                description: '',
                date: '',
                createdAt: ''
            },
            {
                id: '',
                type: 'expense',
                amount: 50,
                category: '',
                description: '',
                date: '',
                createdAt: ''
            }
        ]
        expect( calculateTotalIncome(transactions) ).toEqual(0)
    })
})

