import { useEffect, useState } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import './ResetPasswordPage.css'

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const { token: routeToken } = useParams()
  const location = useLocation()
  const [token, setToken] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [email, setEmail] = useState('')
  const [requestSuccess, setRequestSuccess] = useState('')
  const [requestError, setRequestError] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    let resolvedToken = ''

    // 1) token desde ruta: /reset-password/xyz
    if (routeToken) {
      resolvedToken = routeToken
    }

    // 2) token como query param: /reset-password?token=abc
    if (!resolvedToken) {
      const params = new URLSearchParams(location.search)
      resolvedToken = params.get('token') || ''
    }

    setToken(resolvedToken)
  }, [routeToken, location.search])

  const [isLoading, setIsLoading] = useState(false)

  const getCsrfTokenFromCookie = () => {
    const csrfMatch = document.cookie.match('(^|;)\\s*csrftoken=([^;]+)')
    return csrfMatch ? csrfMatch.pop() : ''
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!token) {
      setError('Token inválido o no presente en la URL.')
      return
    }

    if (password.length <= 8) {
      setError('La contraseña debe tener al menos 8 caracteres.')
      return
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setIsLoading(true)

    try {
      const csrfToken = getCsrfTokenFromCookie()
      const response = await fetch('http://localhost:8000/api/auth/password-reset/confirm/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          ...(csrfToken ? { 'X-CSRFTOKEN': csrfToken } : {}),
        },
        body: JSON.stringify({ token, new_password: password }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        const message = data.detail || data.error || 'Error al restablecer contraseña.'
        throw new Error(message)
      }

      setSuccess('Contraseña restablecida correctamente. Redirigiendo al login...')
      setPassword('')
      setConfirmPassword('')
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      setError(err.message || 'Error al restablecer contraseña.')
    } finally {
      setIsLoading(false)
    }
  }

  const onSendResetEmail = async (event) => {
    event.preventDefault()
    setRequestError('')
    setRequestSuccess('')

    if (!email) {
      setRequestError('Por favor ingresa un email válido.')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('http://localhost:8000/api/auth/password-reset/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        const message = data.detail || data.error || 'No se pudo enviar el email de recuperación.'
        throw new Error(message)
      }

      const data = await response.json().catch(() => ({}))
      setRequestSuccess(data.message || 'Email de recuperación enviado correctamente.')
      setEmail('')
    } catch (err) {
      setRequestError(err.message || 'Error al solicitar reset de contraseña.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="reset-page">
      <div className="reset-card">
        <h1>Restablecer contraseña</h1>

        {token ? (
          <form onSubmit={onSubmit} className="reset-card">
            <label htmlFor="password">
              Nueva contraseña
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            <label htmlFor="confirmPassword">
              Confirmar contraseña
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </label>

            {error && <p className="message error">{error}</p>}
            {success && <p className="message success">{success}</p>}

            <button type="submit" disabled={isLoading}>
              {isLoading ? 'Enviando...' : 'Guardar nueva contraseña'}
            </button>
          </form>
        ) : (
          <form onSubmit={onSendResetEmail} className="reset-card">
            <p>Ingresa tu email para recibir el enlace de recuperación.</p>
            <label htmlFor="reset-email">
              Email
              <input
                id="reset-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            {requestError && <p className="message error">{requestError}</p>}
            {requestSuccess && <p className="message success">{requestSuccess}</p>}

            <button type="submit" disabled={isLoading}>
              {isLoading ? 'Enviando...' : 'Enviar correo de recuperación'}
            </button>
          </form>
        )}
      </div>
    </main>
  )
}