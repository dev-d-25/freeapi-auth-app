import { useState, useEffect } from 'react'
import { getCurrentUser, logoutUser } from '../api/auth'
import { LoadingSpinner } from './LoadingSpinner'
import { useAuth } from '../stores/AuthProvider'
import '../App.css'

export function UserProfile() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { logout, isAuthenticated } = useAuth()

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true)
        const data = await getCurrentUser()
        setUser(data.data)
      } catch (err: any) {
        setError(err.message || 'Failed to fetch profile')
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [])

  const handleLogout = async () => {
    try {
      await logoutUser()
    } catch {
      // ignore
    } finally {
      logout()
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="profile-container">
        <p>You are not logged in. <a href="/login">Login here</a></p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="profile-container">
        <LoadingSpinner size="lg" />
        <p>Loading profile...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="profile-container">
        <div className="message message--error">{error}</div>
        <a href="/login" className="auth-link">Back to Login</a>
      </div>
    )
  }

  return (
    <div className="profile-container">
      <h1>Profile</h1>
      {user && (
        <div className="profile-card">
          {user.avatar?.url && (
            <img
              src={user.avatar.url}
              alt={user.username}
              className="profile-image"
            />
          )}
          <div className="profile-field">
            <span className="profile-label">ID</span>
            <span className="profile-value">{user._id}</span>
          </div>
          <div className="profile-field">
            <span className="profile-label">Username</span>
            <span className="profile-value">{user.username}</span>
          </div>
          <div className="profile-field">
            <span className="profile-label">Email</span>
            <span className="profile-value">{user.email}</span>
          </div>
          <div className="profile-field">
            <span className="profile-label">Role</span>
            <span className="profile-value">{user.role}</span>
          </div>
          <div className="profile-field">
            <span className="profile-label">Login Type</span>
            <span className="profile-value">{user.loginType}</span>
          </div>
          <div className="profile-field">
            <span className="profile-label">Verified</span>
            <span className="profile-value">{user.isEmailVerified ? 'Yes' : 'No'}</span>
          </div>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      )}
    </div>
  )
}