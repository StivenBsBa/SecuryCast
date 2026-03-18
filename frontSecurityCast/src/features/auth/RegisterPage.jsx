import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './RegisterPage.css'

const API_BASE = 'http://localhost:8000'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleRegister = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!fullName || !email || !password) {
      setError('Completa todos los campos.')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch(`${API_BASE}/api/users/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ full_name: fullName, email, password }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        const message = data.detail || data.error || (data.email ? data.email[0] : 'Error al registrar')
        throw new Error(message)
      }

      setSuccess('Usuario creado exitosamente. Redirigiendo a usuarios...')
      setFullName('')
      setEmail('')
      setPassword('')
      setTimeout(() => {
        navigate('/users')
      }, 1200)
    } catch (err) {
      setError(err.message || 'Error al crear usuario.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="main-container">
      <section className="panel" style={{ maxWidth: '560px', margin: '0 auto' }}>
        <h1>Crear cuenta</h1>
        <p style={{ color: 'var(--muted)', marginBottom: '16px' }}>
          Registra un nuevo usuario. La contraseña se encriptará automáticamente.
        </p>

        <form onSubmit={handleRegister} className="form-grid">
          <label>
            Nombre completo
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nombre completo"
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="usuario@ejemplo.com"
              required
            />
          </label>

          <label>
            Contraseña
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              minLength={8}
              required
            />
          </label>

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Creando usuario...' : 'Crear cuenta'}
          </button>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          <div className="link-row" style={{ justifyContent: 'center' }}>
            <span>¿Ya tienes cuenta?</span> <Link to="/login">Iniciar sesión</Link>
          </div>
        </form>
      </section>
    </main>
  )
}