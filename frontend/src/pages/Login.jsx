import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { user, login } = useAuth()
  const navigate = useNavigate()

  const goByRole = (role) => {
    switch (role) {
      case 'etudiant':
        navigate('/etudiant', { replace: true }); break
      case 'scolarite':
        navigate('/scolarite', { replace: true }); break
      case 'directeur':
        navigate('/directeur', { replace: true }); break
      case 'enseignant':
        navigate('/enseignant', { replace: true }); break
      default:
        navigate('/login', { replace: true })
    }

  // Si déjà connecté et on atteint /login, rediriger automatiquement selon le rôle
  React.useEffect(() => {
    if (user && user.role) {
      goByRole(user.role)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const u = await login(email, password, remember)
      goByRole(u.role)
    } catch (err) {
      const msg = err?.response?.data?.message || 'Erreur de connexion.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: '40px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <h2>Connexion</h2>

      {user ? (
        <div style={{ background: '#ecfeff', border: '1px solid #7dd3fc', padding: 12, borderRadius: 8, marginTop: 12 }}>
          <div>Connecté en tant que <b>{user.name}</b> ({user.email})</div>
          <div>Rôle: <b>{user.role}</b></div>
        </div>
      ) : (
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, marginTop: 16 }}>
          <label style={{ display: 'grid', gap: 6 }}>
            <span>Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
          </label>
          <label style={{ display: 'grid', gap: 6 }}>
            <span>Mot de passe</span>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            <span>Se souvenir de moi</span>
          </label>
          {error && (
            <div style={{ color: '#b91c1c' }}>{error}</div>
          )}
          <button disabled={loading} type="submit" style={{ padding: '10px 14px', borderRadius: 8, background: '#111827', color: 'white', border: 'none' }}>
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
      )}

      <div style={{ marginTop: 16 }}>
        <Link to="/register">Créer un compte étudiant</Link>
      </div>
    </div>
  )
}
