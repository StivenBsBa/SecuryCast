import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <main className="main-container">
      <section className="panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
          <div>
            <h1>SecurityCast</h1>
            <p style={{ color: 'var(--muted)', marginTop: '10px', maxWidth: '560px' }}>
              Accede a tu panel de usuarios, recupera contraseñas y gestiona el catálogo completo desde una sola aplicación.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to="/login">
              <button>Iniciar sesión</button>
            </Link>
            <Link to="/register">
              <button style={{ backgroundColor: 'var(--secondary)' }}>Crear cuenta</button>
            </Link>
          </div>
        </div>
      </section>

      <section className="panel" style={{ marginTop: '20px' }}>
        <h2>Funcionalidades</h2>
        <ul>
          <li>Autenticación con JWT</li>
          <li>Recuperación de contraseña con token válido</li>
          <li>Listado paginado de usuarios</li>
          <li>Filtros por email y estado</li>
          <li>Registro público</li>
        </ul>
      </section>
    </main>
  )
}