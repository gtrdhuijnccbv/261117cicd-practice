import { render, screen } from '@testing-library/react'
import App from './App'

test('App render text', () => {
  render(<App />)
  expect(screen.getByText(/React \+ Vite Frontend/)).toBeInTheDocument()
})
