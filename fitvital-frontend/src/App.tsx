import './App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <main className="app-shell">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route
            path="/login"
            element={
              <section>
                <h1>Login</h1>
                <form
                  aria-label="Login"
                  onSubmit={(event) => event.preventDefault()}
                >
                  <label htmlFor="email">E-mail</label>
                  <input id="email" name="email" type="email" />
                  <label htmlFor="password">Senha</label>
                  <input id="password" name="password" type="password" />
                  <button type="submit">Entrar</button>
                </form>
              </section>
            }
          />
          <Route path="/dashboard" element={<h1>Dashboard</h1>} />
          <Route path="/unauthorized" element={<h1>Acesso negado</h1>} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
