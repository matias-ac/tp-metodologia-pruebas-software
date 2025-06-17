import { expect, test, vi } from 'vitest'

import { saveTransactions } from './storage.ts'
import { Transaction } from '../types/'

test('llama a la función setItem de localStorage con la storage key y la lista de transacciones en formato string', () => {
    const localStorageMock = {
        // clear: vi.fn(),
        // key: vi.fn(),
        // getItem: vi.fn(),
        setItem: vi.fn(),
        // removeItem: vi.fn()
    }
    vi.stubGlobal('localStorage', localStorageMock)

    const storageKey = 'expense-tracker-transactions'
    const transactions: Transaction[] = []
    const transactionsAsString = JSON.stringify(transactions)

    saveTransactions(transactions)

    expect(localStorageMock.setItem)
        .toHaveBeenCalledWith(storageKey, transactionsAsString)
})
