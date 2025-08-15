import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import App from './App'
import axios from 'axios'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

jest.mock('axios')

test('converts number and displays result', async () => {
  axios.get.mockResolvedValueOnce({
    data: 'One Hundred Twenty Three Dollars and Forty Five Cents'
  })

  render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
)

  const input = screen.getByPlaceholderText(/e.g. 123.45/i)
  fireEvent.change(input, { target: { value: '123.45' } })

  fireEvent.click(screen.getByRole('button', { name: /convert/i }))

  const result = await screen.findByText(/one hundred twenty three dollars/i)
  expect(result).toBeInTheDocument()
})

test('result remains visible after clearing input', async () => {
  axios.get.mockResolvedValueOnce({
    data: 'Nine Hundred Eighty Seven Dollars and Sixty Five Cents'
  })

  render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  )

  const input = screen.getByPlaceholderText(/e.g. 123.45/i)
  fireEvent.change(input, { target: { value: '987.65' } })

  fireEvent.click(screen.getByRole('button', { name: /convert/i }))

  const result = await screen.findByText(/nine hundred eighty seven/i)
  expect(result).toBeInTheDocument()

  // Clear input
  fireEvent.change(input, { target: { value: '' } })

  // Result should still be there
  expect(screen.getByText(/nine hundred eighty seven/i)).toBeInTheDocument()
})

test('renders heading, input, and button', () => {
  render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  )

  expect(screen.getByRole('heading', { name: /number to words converter/i })).toBeInTheDocument()
  expect(screen.getByLabelText(/enter amount/i)).toBeInTheDocument()
  expect(screen.getByPlaceholderText(/e.g. 123.45/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /convert/i })).toBeInTheDocument()
})

test('input is inside a form element', () => {
  render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  )

  const input = screen.getByPlaceholderText(/e.g. 123.45/i)
  expect(input.closest('form')).toBeInTheDocument()
})

test('result paragraph appears only after conversion', async () => {
  axios.get.mockResolvedValueOnce({
    data: 'One Hundred'
  })

  render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  )

  // Result should not be in the DOM yet
  expect(screen.queryByText(/one hundred/i)).not.toBeInTheDocument()

  const input = screen.getByPlaceholderText(/e.g. 123.45/i)
  fireEvent.change(input, { target: { value: '100' } })
  fireEvent.click(screen.getByRole('button', { name: /convert/i }))

  const result = await screen.findByText(/one hundred/i)
  expect(result).toBeInTheDocument()
})
