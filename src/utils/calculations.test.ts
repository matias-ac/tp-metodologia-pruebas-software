import { describe, expect, test } from 'vitest'

import { Transaction } from '../types'
import {
    calculateTotalBalance,
    calculateTotalIncome,
    calculateTotalExpenses
} from './calculations'

describe('La función calculateTotalIncome:', () => {

    test('retorna 0 cuando recibe una lista de transacciones vacía', () => {
        const emptyTransactionsList: Transaction[] = []
        expect(calculateTotalIncome(emptyTransactionsList)).toEqual(0)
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
        expect(calculateTotalIncome(transactions)).toEqual(0)
    })
})


describe('La función calculateTotalBalance:', () => {

    test('retorna 100 cuando recibe una lista de transacciones que sólo contiene 2 ingresos de 50 cada uno', () => {
        const transactions: Transaction[] = [
            {
                id: '',
                type: 'income',
                amount: 50,
                category: '',
                description: '',
                date: '',
                createdAt: ''
            },
            {
                id: '',
                type: 'income',
                amount: 50,
                category: '',
                description: '',
                date: '',
                createdAt: ''
            }
        ]
        expect(calculateTotalBalance(transactions)).toEqual(100)
    })

    test('retorna 83 cuando recibe una lista de transacciones que sólo contiene 2 ingresos de 50 cada uno y 1 gasto de 17', () => {
        const transactions: Transaction[] = [
            {
                id: '',
                type: 'income',
                amount: 50,
                category: '',
                description: '',
                date: '',
                createdAt: ''
            },
            {
                id: '',
                type: 'income',
                amount: 50,
                category: '',
                description: '',
                date: '',
                createdAt: ''
            },
            {
                id: '',
                type: 'expense',
                amount: 17,
                category: '',
                description: '',
                date: '',
                createdAt: ''
            }
        ]
        expect(calculateTotalBalance(transactions)).toEqual(83)
    })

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
})


describe('La función calculateTotalExpenses:', () => {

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
})

