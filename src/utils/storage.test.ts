import { describe, expect, test, vi } from 'vitest'

import { saveTransactions, loadTransactions } from './storage.ts'
import { Transaction } from '../types/'

describe('La función saveTransactions:', () => {

    test('llama al método setItem de localStorage una vez', () => {
        const localStorageMock = {
            setItem: vi.fn(),
        }
        vi.stubGlobal('localStorage', localStorageMock)

        saveTransactions([])

        expect(localStorageMock.setItem).toHaveBeenCalledOnce()
    })

    test('llama al método setItem de localStorage con la storage key y la lista de transacciones en formato string', () => {
        const localStorageMock = {
            setItem: vi.fn(),
        }
        vi.stubGlobal('localStorage', localStorageMock)

        const storageKey = 'expense-tracker-transactions'
        const transactions: Transaction[] = []
        const transactionsAsString = JSON.stringify(transactions)

        saveTransactions(transactions)

        expect(localStorageMock.setItem)
            .toHaveBeenCalledWith(storageKey, transactionsAsString)
    })
})

describe('La función loadTransactions:', () => {

    test('llama al método getItem de localStorage una vez con la storageKey', () => {
        const storageKey = 'expense-tracker-transactions'
        const localStorageMock = {
            clear: vi.fn(),
            key: vi.fn(),
            getItem: vi.fn(),
            setItem: vi.fn(),
            removeItem: vi.fn()
        }
        vi.stubGlobal('localStorage', localStorageMock)

        loadTransactions()

        expect(localStorageMock.getItem)
            .toHaveBeenCalledExactlyOnceWith(storageKey)
    })

    test('retorna un array vacío cuando el método getItem de localStorage retorna null', () => {
        const localStorageMock = {
            clear: vi.fn(),
            key: vi.fn(),
            getItem: vi.fn().mockReturnValue(null),
            setItem: vi.fn(),
            removeItem: vi.fn()
        }
        vi.stubGlobal('localStorage', localStorageMock)

        expect(loadTransactions()).toEqual([])
    })

    test('retorna un array con 2 transacciones cuando el método getItem de localStorage retorna un array con 2 transacciones', () => {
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

        const localStorageMock = {
            clear: vi.fn(),
            key: vi.fn(),
            getItem: vi.fn().mockReturnValue(JSON.stringify(transactions)),
            setItem: vi.fn(),
            removeItem: vi.fn()
        }
        vi.stubGlobal('localStorage', localStorageMock)

        expect(loadTransactions()).toEqual(transactions)
    })

})

