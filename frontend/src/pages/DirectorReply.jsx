import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../api'

export default function DirectorReply() {
  const { id } = useParams()
  const [text, setText] = useState('')
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const fd = new FormData()
      fd.append('reply_text', text)
      if (file) fd.append('reply_file', file)
      await api.post(`/api/demandes/${id}/director-reply`, fd)
      setSuccess('Réponse envoyée à la scolarité.')
      setTimeout(()=> navigate('/directeur/reponses-enseignants', { replace: true }), 800)
    } catch (e) {
      setError("Échec de l'envoi de la réponse.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Répondre à la scolarité</h2>
        <Link to="/directeur/reponses-enseignants" style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', textDecoration:'none', color:'#111827', background:'#fff' }}>Retour</Link>
      </div>

      {!!error && <div style={{ padding:10, border:'1px solid #fecaca', background:'#fee2e2', color:'#991b1b', borderRadius:10, marginBottom:12 }}>{error}</div>}
      {!!success && <div style={{ padding:10, border:'1px solid #bbf7d0', background:'#dcfce7', color:'#166534', borderRadius:10, marginBottom:12 }}>{success}</div>}

      <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, background:'#fff', boxShadow:'0 1px 2px rgba(0,0,0,0.04)' }}>
        <form onSubmit={onSubmit} style={{ display:'grid', gap:12 }}>
          <label style={{ display:'grid', gap:6 }}>
            <span style={{ color:'#6b7280' }}>Votre réponse</span>
            <textarea required rows={8} value={text} onChange={(e)=>setText(e.target.value)} style={{ padding:12, border:'1px solid #e5e7eb', borderRadius:10 }} />
          </label>
          <label style={{ display:'grid', gap:6 }}>
            <span style={{ color:'#6b7280' }}>Pièce jointe (optionnelle)</span>
            <input type="file" onChange={e=>setFile(e.target.files?.[0] || null)} />
          </label>
          <div style={{ display:'flex', justifyContent:'flex-end' }}>
            <button disabled={loading} type="submit" style={{ padding:'10px 14px', borderRadius:10, background: loading ? '#9ca3af' : '#111827', color:'#fff', border:'none' }}>
              {loading ? 'Envoi…' : 'Envoyer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
