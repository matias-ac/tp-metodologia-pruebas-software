import { describe, expect, test } from 'vitest'

import { calculateTotalIncome } from './calculations'
import { Transaction } from '../types'

describe('calculateTotalIncome:', () => {

    test('retorna 0 cuando recibe una lista de transacciones vacía', () => {
        const emptyTransactionsList: Transaction[] = []
        expect( calculateTotalIncome(emptyTransactionsList) ).toEqual(0)
    })

})

