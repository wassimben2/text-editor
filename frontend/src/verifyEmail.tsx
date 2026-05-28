import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
export default function VerifyEmail() {
  const [code, setCode] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const verify = async () => {
    if (!code) {
      setMessage('Please enter the code')
      return
    }
    setLoading(true)
    setMessage(null)
    try {
      const res = await fetch(`http://localhost:3000/auth/verify/${encodeURIComponent(code)}`)
      const body = await res.json().catch(() => ({}))
      if (res.ok) {setMessage(body.message || 'Email verified')
        navigate('/login')
      }
      else setMessage(body.error || body.message || 'Verification failed')
    } catch {
      setMessage('Network error')
    }
    setLoading(false)
  }

  return (
    <main className="app-shell verify-shell">
      <header className="topbar verify-topbar">
        <a className="topbar-brand" href="/" aria-label="Text Editor App home">
          <span className="brand-mark">TE</span>
          <span>
            <strong>Text Editor App</strong>
            <small>Email verification</small>
          </span>
        </a>

        <a className="topbar-cta" href="/">
          Back home
        </a>
      </header>

      <section className="verify-page">
        <div className="verify-card verify-card-large">
          <p className="form-kicker">Verify email</p>
          <h1>Confirm your account with the code we sent.</h1>
          <p>
            Enter the 6-digit code from your inbox to finish setting up your
            account.
          </p>

          <div className="verify-form-row">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter code"
            />
            <button onClick={verify} disabled={loading}>
              {loading ? 'Verifying…' : 'Verify'}
            </button>
          </div>

          {message ? <p className="verify-message">{message}</p> : null}

          <p className="verify-footer">
            If you do not have a code yet, return <a href="/">home</a> and
            register.
          </p>
        </div>
      </section>
    </main>
  )
}
