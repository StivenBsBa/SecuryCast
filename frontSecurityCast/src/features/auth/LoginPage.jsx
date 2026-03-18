import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './LoginPage.css'

const API_BASE = 'http://localhost:8000'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const [resetEmail, setResetEmail] = useState('')
  const [resetMessage, setResetMessage] = useState('')
  const [resetError, setResetError] = useState('')
  const [resetLoading, setResetLoading] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      navigate('/users', { replace: true })
    }
  }, [navigate])

  const handleLogin = async (event) => {
    event.preventDefault()
    setLoginError('')

    if (!email || !password) {
      setLoginError('Por favor ingresa usuario y contraseña.')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch(`${API_BASE}/api/auth/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        const message = data.detail || data.error || 'Credenciales inválidas.'
        throw new Error(message)
      }

      const data = await response.json()
      if (data.access && data.refresh) {
        localStorage.setItem('accessToken', data.access)
        localStorage.setItem('refreshToken', data.refresh)
        navigate('/users')
      } else {
        throw new Error('No se recibió token JWT.')
      }
    } catch (err) {
      setLoginError(err.message || 'Error de autentificación.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordReset = async (event) => {
    event.preventDefault()
    setResetError('')
    setResetMessage('')

    if (!resetEmail) {
      setResetError('Ingrese un email para el reset.')
      return
    }

    setResetLoading(true)

    try {
      const response = await fetch(`${API_BASE}/api/auth/password-reset/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email: resetEmail }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        const message = data.detail || data.error || 'Error al enviar el email de reset.'
        throw new Error(message)
      }

      setResetMessage('Correo de recuperación enviado. Revisa tu bandeja.')
      setResetEmail('')
    } catch (err) {
      setResetError(err.message || 'No se pudo enviar el correo.')
    } finally {
      setResetLoading(false)
    }
  }

  return (
    <main className="main-container">
      <section className="panel" style={{ maxWidth: '560px', margin: '0 auto' }}>
        <h1>Iniciar sesión</h1>
        <p style={{ color: 'var(--muted)', marginBottom: '16px' }}>
          Ingresa con tu correo y contraseña para acceder al panel de usuarios.
        </p>

        <form onSubmit={handleLogin} className="auth-form">
          <label htmlFor="login-email">
            Email
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label htmlFor="login-password">
            Contraseña
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          {loginError && <p className="message error">{loginError}</p>}

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Autenticando...' : 'Iniciar sesión'}
          </button>
        </form>

        <div className="login-links" style={{ justifyContent: 'space-between', marginTop: '16px' }}>
          <Link to="/reset-password">Olvidaste tu contraseña?</Link>
          <Link to="/register">Crear cuenta</Link>
        </div>
      </section>
    </main>
  )
}