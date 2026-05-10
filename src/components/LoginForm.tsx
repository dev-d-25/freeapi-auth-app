import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../api/auth'
import { LoadingSpinner } from './LoadingSpinner'
import '../App.css'

export function LoginForm() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const data = await loginUser({ username, password })
      localStorage.setItem('token', data.data.accessToken)
      setSuccess('Login successful!')
      setTimeout(() => navigate('/profile'), 1000)
    } catch (err: any) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <h1>Login</h1>
      {error && <div className="message message--error">{error}</div>}
      {success && <div className="message message--success">{success}</div>}
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            disabled={loading}
            placeholder="Enter username"
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
            placeholder="Enter password"
          />
        </div>
        <button type="submit" className="auth-button" disabled={loading}>
          {loading ? <LoadingSpinner size="sm" /> : 'Login'}
        </button>
      </form>
      <p className="auth-link">
        Don&apos;t have an account? <a href="/register">Register</a>
      </p>
    </div>
  )
}