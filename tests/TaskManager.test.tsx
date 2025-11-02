import { render, screen } from '@testing-library/react'
import TaskManager from '../components/TaskManager'

test('renders TaskManager input and add button', ()=> {
  render(<TaskManager />)
  expect(screen.getByPlaceholderText(/New task/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /Add/i })).toBeInTheDocument()
})
