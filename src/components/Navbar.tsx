import { useLocation, useNavigate } from 'react-router-dom'
import { logoutUser } from '../api/auth'
import { useAuth } from '../stores/AuthProvider'

export function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = async () => {
    try {
      await logoutUser()
    } catch {
      // ignore
    } finally {
      logout()
    }
  }

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar__brand" onClick={() => navigate('/')}>
        FreeAPI Auth
      </div>
      <div className="navbar__links">
        {!isAuthenticated ? (
          <>
            <a
              href="/login"
              className={`navbar__link ${isActive('/login') ? 'navbar__link--active' : ''}`}
            >
              Login
            </a>
            <a
              href="/register"
              className={`navbar__link ${isActive('/register') ? 'navbar__link--active' : ''}`}
            >
              Register
            </a>
          </>
        ) : (
          <>
            <a
              href="/profile"
              className={`navbar__link ${isActive('/profile') ? 'navbar__link--active' : ''}`}
            >
              Profile
            </a>
            <button onClick={handleLogout} className="navbar__logout">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  )
}