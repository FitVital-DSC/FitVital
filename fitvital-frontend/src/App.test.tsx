import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

function abrirEm(caminho: string) {
  window.history.pushState({}, '', caminho)
  render(<App />)
}

describe('FitVital routes (F01)', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/')
  })

  afterEach(() => {
    cleanup()
  })

  it('redirects the root path to /login (CA01)', () => {
    abrirEm('/')

    expect(window.location.pathname).toBe('/login')
  })

  it('shows the login page at /login (CA02)', () => {
    abrirEm('/login')

    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
  })

  it('shows the dashboard page at /dashboard (CA03)', () => {
    abrirEm('/dashboard')

    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
  })

  it('shows the access denied page at /unauthorized (CA04)', () => {
    abrirEm('/unauthorized')

    expect(screen.getByRole('heading', { name: 'Acesso negado' })).toBeInTheDocument()
  })

  it('shows the e-mail and password fields and submit button (CA02)', () => {
    abrirEm('/login')

    expect(screen.getByLabelText('E-mail')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password')
    expect(screen.getByRole('button', { name: 'Entrar' })).toHaveAttribute('type', 'submit')
  })

  it('does not send the login form (RN02)', async () => {
    const fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)
    const xhrSpy = vi.spyOn(XMLHttpRequest.prototype, 'send')
    const user = userEvent.setup()
    abrirEm('/login')

    await user.type(screen.getByLabelText('E-mail'), 'aluno@example.test')
    await user.type(screen.getByLabelText('Senha'), 'senha-teste')
    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(fetchSpy).not.toHaveBeenCalled()
    expect(xhrSpy).not.toHaveBeenCalled()
    expect(screen.getByRole('form', { name: 'Login' })).not.toHaveAttribute('action')
    expect(screen.getByRole('button', { name: 'Entrar' })).not.toHaveAttribute('formaction')

    xhrSpy.mockRestore()
    vi.unstubAllGlobals()
  })

  it('does not invent a page for an unknown route', () => {
    abrirEm('/rota-inexistente')

    expect(screen.queryByRole('heading', { name: 'Login' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Dashboard' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Acesso negado' })).not.toBeInTheDocument()
  })
})
