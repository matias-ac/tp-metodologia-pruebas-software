import { expect, test } from 'vitest'
import { render } from '@testing-library/react'

import App from './App.tsx'

test('App renderiza', () => {
  expect(() => render(<App />)).not.toThrow()
})
