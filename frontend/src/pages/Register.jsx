import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [ine, setIne] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState({})
  const [created, setCreated] = useState(null)
  const { registerStudent } = useAuth()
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
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setErrors({})
    try {
      const user = await registerStudent({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
        ine,
      })
      setCreated(user)
      goByRole(user.role)
    } catch (err) {
      const resp = err?.response
      if (resp?.status === 422) {
        const msg = resp?.data?.message || 'Erreurs de validation.'
        setError(msg)
        const v = resp?.data?.errors || {}
        setErrors(v)
      } else {
        setError('Erreur lors de l\'inscription.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 480, margin: '40px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <h2>Inscription étudiant</h2>

      {created ? (
        <div style={{ background: '#ecfeff', border: '1px solid #7dd3fc', padding: 12, borderRadius: 8, marginTop: 12 }}>
          <div>Compte créé pour <b>{created.name}</b> ({created.email})</div>
          <div>Rôle: <b>{created.role}</b></div>
          <div style={{ marginTop: 12 }}>
            <Link to="/login">Aller à la connexion</Link>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, marginTop: 16 }}>
          <label style={{ display: 'grid', gap: 6 }}>
            <span>Nom complet</span>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            {errors.name && <span style={{ color: '#b91c1c' }}>{errors.name.join(', ')}</span>}
          </label>
          <label style={{ display: 'grid', gap: 6 }}>
            <span>Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            {errors.email && <span style={{ color: '#b91c1c' }}>{errors.email.join(', ')}</span>}
          </label>
          <label style={{ display: 'grid', gap: 6 }}>
            <span>INE</span>
            <input type="text" required value={ine} onChange={(e) => setIne(e.target.value)} style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            {errors.ine && <span style={{ color: '#b91c1c' }}>{errors.ine.join(', ')}</span>}
          </label>
          <label style={{ display: 'grid', gap: 6 }}>
            <span>Mot de passe</span>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            {errors.password && <span style={{ color: '#b91c1c' }}>{errors.password.join(', ')}</span>}
          </label>
          <label style={{ display: 'grid', gap: 6 }}>
            <span>Confirmer le mot de passe</span>
            <input type="password" required value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
          </label>

          {error && (
            <div style={{ color: '#b91c1c' }}>{error}</div>
          )}

          <button disabled={loading} type="submit" style={{ padding: '10px 14px', borderRadius: 8, background: '#111827', color: 'white', border: 'none' }}>
            {loading ? 'Inscription…' : 'Créer le compte'}
          </button>

          <div>
            <Link to="/login">Déjà un compte ? Se connecter</Link>
          </div>
        </form>
      )}
    </div>
  )
}
