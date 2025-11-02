import { render, screen } from '@testing-library/react'
import ContactList from '../components/ContactList'

test('renders ContactList search input', ()=> {
  render(<ContactList />)
  expect(screen.getByPlaceholderText(/Search by name or email/i)).toBeInTheDocument()
})
