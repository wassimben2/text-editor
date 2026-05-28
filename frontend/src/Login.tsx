import './App.css'
import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import toast from 'react-hot-toast'



export default function Login() {

const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  try {
    const res = await fetch('http://localhost:3000/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    })
    const data = await res.json().catch(() => ({}))
    if (res.ok) {
        localStorage.setItem('token', data.token)
      toast.success(data.message || 'Login successful')
      setTimeout(() => {
        window.location.href = '/editor'
      }, 3000)
    } else {
      toast.error(data.error || data.message || 'Login failed')
    }
    } catch {
      toast.error('Network error')
    }

  }


  return (
    <main className="app-shell auth-page-shell">
      <header className="topbar auth-topbar">
        <a className="topbar-brand" href="/" aria-label="Text Editor App home">
          <span className="brand-mark">TE</span>
          <span>
            <strong>Text Editor App</strong>
            <small>Login</small>
          </span>
        </a>

        <a className="topbar-cta" href="/">
          Back home
        </a>
      </header>

      <section className="verify-page auth-page-content">
        <div className="verify-card verify-card-large auth-card">
          <p className="form-kicker">Login</p>
          <h1>Sign in to your workspace.</h1>
          <p>
            Use your email and password to continue into the editor.
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <label>
              <span>Email</span>
              <input type="email" name="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>

            <label>
              <span>Password</span>
              <input type="password" name="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </label>

            <button type="submit">Login</button>
          </form>

          <p className="verify-footer">
            No account yet? <a href="/#register">Create one</a>
          </p>
        </div>
      </section>
      <Toaster position="top-right" />
    </main>
  )
}
