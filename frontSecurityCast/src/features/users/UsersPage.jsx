import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './UsersPage.css'

const API_BASE = 'http://localhost:8000'

export default function UsersPage() {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [emailFilter, setEmailFilter] = useState('')
  const [isActiveFilter, setIsActiveFilter] = useState('')
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(1)

  const accessToken = localStorage.getItem('accessToken')

  useEffect(() => {
    if (!accessToken) {
      navigate('/login')
      return
    }

    let cancel = false
    const timer = setTimeout(async () => {
      if (!cancel) {
        await fetchUsers()
      }
    }, 300)

    return () => {
      cancel = true
      clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessToken, page, emailFilter, isActiveFilter])

  const fetchUsers = async () => {
    setError('')
    setIsLoading(true)

    const params = new URLSearchParams()
    if (emailFilter) params.set('email', emailFilter)
    if (isActiveFilter !== '') params.set('is_active', isActiveFilter)
    params.set('page', page)

    try {
      const response = await fetch(`${API_BASE}/api/users/?${params.toString()}`, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        const message = data.detail || 'No autorizado o error del servidor.'
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('accessToken')
          localStorage.removeItem('refreshToken')
          navigate('/login')
        }
        throw new Error(message)
      }

      const data = await response.json()
      setUsers(data.results || data || [])

      if (data.count && data.results) {
        const total = Math.ceil(data.count / (data.page_size || data.results.length || 1))
        setPageCount(total || 1)
      } else {
        setPageCount(1)
      }
    } catch (err) {
      setError(err.message || 'Error al cargar usuarios')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    navigate('/login')
  }

  return (
    <main className="users-page">
      <header>
        <h1>Users</h1>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </header>

      <div className="filter-form" aria-label="filtro de usuarios">
        <div className="filter-row">
          <label htmlFor="filter-email">Filtrar por email</label>
          <input
            id="filter-email"
            type="search"
            placeholder="john@ejemplo.com"
            value={emailFilter}
            onChange={(e) => {
              setEmailFilter(e.target.value)
              setPage(1)
            }}
          />
        </div>

        <div className="filter-row">
          <label htmlFor="filter-active">Estado</label>
          <select
            id="filter-active"
            value={isActiveFilter}
            onChange={(e) => {
              setIsActiveFilter(e.target.value)
              setPage(1)
            }}
          >
            <option value="">Todos</option>
            <option value="true">Activo</option>
            <option value="false">Inactivo</option>
          </select>
        </div>
      </div>

      {error && <p className="error">{error}</p>}
      {isLoading ? (
        <p>Cargando usuarios...</p>
      ) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>Nombre completo</th>
              <th>Email</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user, idx) => (
                <tr key={user.id || idx}> 
                  <td>{user.full_name || '—'}</td>
                  <td>{user.email || '—'}</td>
                  <td className={user.is_active ? 'badge-active' : 'badge-inactive'}>
                    {user.is_active ? 'Activo' : 'Inactivo'}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center">
                  No hay usuarios
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      <div className="pagination">
        <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1}>
          Anterior
        </button>
        <span>
          Página {page} of {pageCount}
        </span>
        <button onClick={() => setPage((p) => Math.min(pageCount, p + 1))} disabled={page >= pageCount}>
          Siguiente
        </button>
      </div>
    </main>
  )
}