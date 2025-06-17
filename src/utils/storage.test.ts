import { expect, test, vi } from 'vitest'

import { saveTransactions } from './storage.ts'

test('llama a setItem 1 vez', () => {
    const localStorageMock = {
        clear: vi.fn(),
        key: vi.fn(),
        getItem: vi.fn(),
        setItem: vi.fn(),
        removeItem: vi.fn()
    }
    vi.stubGlobal('localStorage', localStorageMock)

    saveTransactions([])

    expect(localStorageMock.setItem).toHaveBeenCalledOnce()
    vi.restoreAllMocks()
})
