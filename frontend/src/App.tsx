import ScrollReveal from './components/ScrollReveal'
import './App.css'
import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import toast from 'react-hot-toast'
import VerifyEmail from './verifyEmail'

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('')
  const [serverMessage, setServerMessage] = useState<string | null>(null)
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/'

  if (pathname === '/verify-email' || pathname.startsWith('/auth/verify')) {
    return <VerifyEmail />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try{
      const response = await fetch("http://localhost:3000/auth/register",{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({name,email,password,confirmPassword})
      })
      const data = await response.json().catch(() => ({}));
      console.log('register response', response.status, data);
        if (response.ok) {
        toast.success(data.message || 'Registration successful! go check your email to verify your account.')
        setServerMessage(data.message || 'Registration successful go check your email to verify your account.')
        window.location.href = '/verify-email'
      } else if (response.status === 400 && data.details) {
        const msg = Array.isArray(data.details) ? data.details.join('; ') : data.error || data.message || JSON.stringify(data)
        toast.error(msg)
        setServerMessage(msg)
      } else {
        const msg = data.error || data.message || 'Registration failed'
        toast.error(msg)
        setServerMessage(msg)
      }

    }catch(error){
      console.error("Error:",error);
      toast.error("Registration failed.")
      setServerMessage('Network error or CORS blocked the request')
        }
      }
    
  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="topbar-brand" href="#home" aria-label="Text Editor App home">
          <span className="brand-mark">TE</span>
          <span>
            <strong>Text Editor App</strong>
            <small>Clean writing. Fast flow.</small>
          </span>
        </a>

        <nav className="topbar-nav" aria-label="Primary navigation">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#register">Register</a>
          <a href="#verify">Verify</a>
        </nav>

        <a className="topbar-cta" href="#register">
          Get started
        </a>
      </header>

      <section className="hero-section" id="home">
        <ScrollReveal className="hero-copy-panel">
          <div className="brand-pill" data-reveal-item>
            Distraction-free editor
          </div>
          <h1 data-reveal-item>Write, shape, and ship text without the noise.</h1>
          <p className="hero-copy" data-reveal-item>
            A bold landing page for your text editor app, built to highlight a
            focused writing experience, smooth onboarding, and a polished visual
            identity from the first click.
          </p>

          <div className="hero-actions" data-reveal-item>
            <a className="primary-link" href="#register">
              Create account
            </a>
            <a className="secondary-link" href="#features">
              Explore features
            </a>
          </div>

          <div className="hero-highlights" data-reveal-item>
            <div>
              <strong>Fast</strong>
              <span>minimal editing flow</span>
            </div>
            <div>
              <strong>Secure</strong>
              <span>email verification ready</span>
            </div>
            <div>
              <strong>Focused</strong>
              <span>clean UX for writing</span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal className="hero-visual-panel" delay={0.1}>
          <div className="editor-card" data-reveal-item>
            <div className="editor-card-top">
              <span />
              <span />
              <span />
            </div>
            <div className="editor-window" aria-hidden="true">
              <div className="editor-toolbar">
                <span>Draft mode</span>
                <span>Auto-save on</span>
              </div>
              <h2>Build ideas in a calm, focused workspace.</h2>
              <p>
                Use a streamlined interface for notes, drafts, snippets, and
                polished copy.
              </p>
              <div className="editor-preview">
                <div />
                <div />
                <div />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="info-section" id="features">
        <ScrollReveal className="info-grid" delay={0.05}>
          <article className="info-card" data-reveal-item>
            <span>01</span>
            <h2>Built for text-first workflows</h2>
            <p>
              Give users a clean space to write, review, and manage content
              without visual clutter.
            </p>
          </article>
          <article className="info-card" data-reveal-item>
            <span>02</span>
            <h2>Simple onboarding</h2>
            <p>
              The registration flow stays intact, with the same email-driven
              logic and verification step.
            </p>
          </article>
          <article className="info-card" data-reveal-item>
            <span>03</span>
            <h2>Modern landing page feel</h2>
            <p>
              Strong typography, layered backgrounds, and crisp sections make
              the app feel premium on first load.
            </p>
          </article>
        </ScrollReveal>
      </section>

      <section className="auth-section" id="register">
        <ScrollReveal className="auth-copy-panel">
          <p className="form-kicker" data-reveal-item>
            Register / Login ready
          </p>
          <h2 data-reveal-item>Start your workspace, then come back to edit faster.</h2>
          <p data-reveal-item>
            The page keeps the current register logic untouched while giving
            you a stronger product story and a sharper visual direction.
          </p>

          <div className="auth-notes" data-reveal-item>
            <div>
              <strong>Account creation</strong>
              <span>uses the existing backend flow</span>
            </div>
            <div>
              <strong>Email verification</strong>
              <span>is still routed after success</span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal className="form-panel" delay={0.15}>
          <div className="form-card" data-reveal-item>
            <div className="form-header" data-reveal-item>
              <p className="form-kicker">Register</p>
              <h2>Create your account</h2>
              <p>
                Fill in your details below. The submission logic stays exactly
                the same.
              </p>
            </div>

            <form className="register-form" onSubmit={handleSubmit}>
              <label data-reveal-item>
                <span>Name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" name="name" placeholder="Wassim Bennamane" />
              </label>

              <label data-reveal-item>
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="wassimbennamane6@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              <label data-reveal-item>
                <span>Password</span>
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>

              <label data-reveal-item>
                <span>Confirm password</span>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </label>

              <label className="checkbox-row" data-reveal-item>
                <input type="checkbox" />
                <span>
                  I agree to the terms and privacy policy.
                </span>
              </label>

              <button type="submit" className="primary-action" data-reveal-item>
                Create account
              </button>

              <p className="form-footnote" data-reveal-item>
                Already have an account? <a href="#register">Sign in</a>
              </p>
              {serverMessage ? (
                <div className="server-message" data-testid="reg-message">
                  {serverMessage}
                </div>
              ) : null}
            </form>
          </div>
        </ScrollReveal>
      </section>

      <section className="verify-promo" id="verify">
        <ScrollReveal className="verify-card" delay={0.05}>
          <p className="form-kicker" data-reveal-item>
            Verification
          </p>
          <h2 data-reveal-item>Keep the confirmation step simple and branded.</h2>
          <p data-reveal-item>
            After registration, users are redirected to the email verification
            screen without any change to the backend flow.
          </p>
        </ScrollReveal>
      </section>
      <Toaster />
    </main>
  )
}

export default App;
