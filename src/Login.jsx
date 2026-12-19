
import { useState } from 'react'
import './Login.css'

function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!email.trim() || !password.trim()) {
      alert('Veuillez remplir tous les champs.')
      return
    }

    if (email === 'admin@skymanage.com' && password === 'admin123') {
      onLogin('Administrateur', email)
    } else {
      alert('Email ou mot de passe incorrect.')
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          <div className="login-logo-icon">✈</div>
          <h1>SkyManage</h1>
          <p>Airline Management System</p>
        </div>

        <div className="login-heading">
          <h2>Bienvenue !</h2>
          <p>Connectez-vous à votre espace administrateur.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="login-input-group">
            <label>Adresse e-mail</label>
            <input
              type="email"
              placeholder="admin@skymanage.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="login-input-group">
            <label>Mot de passe</label>
            <div className="login-password">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Entrez votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Masquer' : 'Afficher'}
              </button>
            </div>
          </div>

          <button type="submit" className="login-button">
            Se connecter
          </button>

        </form>

        <div className="login-footer">
          <p>© 2026 SkyManage. Tous droits réservés.</p>
        </div>

      </div>
    </div>
  )
}

export default Login
