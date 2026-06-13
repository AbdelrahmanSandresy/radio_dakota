import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import './LoginPage.css'

export default function LoginPage() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    const success = await login(password)
    if (success) {
      navigate('/home')
    } else {
      setError('Incorrect password. Please try again.')
      setPassword('')
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="login-title">Radio Dakota</div>
        <div className="login-prompt">Please login</div>
        <form onSubmit={handleSubmit}>
          <label className="login-label" htmlFor="password">
            Station Password:
          </label>
          <input
            id="password"
            className="login-input"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError('')
            }}
            placeholder="password"
            autoFocus
          />
          {error && <p className="login-error">{error}</p>}
          <button className="login-btn" type="submit">
            Enter
          </button>
        </form>
      </div>
    </div>
  )
}
