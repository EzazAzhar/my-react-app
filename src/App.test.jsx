import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('CloudDeploy application', () => {
  it('renders the main heading', () => {
    render(<App />)
    expect(screen.getByText(/Build\. Deploy\./i)).toBeInTheDocument()
  })

  it('renders the service cards', () => {
    render(<App />)
    expect(screen.getByText('React Frontend')).toBeInTheDocument()
    expect(screen.getByText('Nginx Server')).toBeInTheDocument()
    expect(screen.getByText('Docker Engine')).toBeInTheDocument()
  })

  it('renders the deployment section', () => {
    render(<App />)
    expect(screen.getByText('ONLINE')).toBeInTheDocument()
  })
})
