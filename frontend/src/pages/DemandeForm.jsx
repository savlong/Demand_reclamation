import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

export default function DemandeForm() {
  const navigate = useNavigate()
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [filiere, setFiliere] = useState('')
  const [objet, setObjet] = useState('')
  const [motif, setMotif] = useState('')
  const [niveauEtude, setNiveauEtude] = useState('')
  const [matiere, setMatiere] = useState('')
  const [enseignantId, setEnseignantId] = useState('')
  const [enseignantCoord, setEnseignantCoord] = useState('')
  const [justificationText, setJustificationText] = useState('')
  const [justificationFile, setJustificationFile] = useState(null)

  useEffect(() => {
    let mounted = true
    api.get('/api/enseignants')
      .then(res => { if (mounted) setTeachers(res.data || []) })
      .catch(() => {})
    return () => { mounted = false }
  }, [])

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const fd = new FormData()
      fd.append('filiere', filiere)
      fd.append('objet', objet)
      fd.append('motif', motif)
      fd.append('niveau_etude', niveauEtude)
      fd.append('matiere', matiere)
      if (enseignantId) fd.append('enseignant_id', enseignantId)
      fd.append('enseignant_coordonnees', enseignantCoord)
      fd.append('justification_text', justificationText)
      if (justificationFile) fd.append('justification_file', justificationFile)

      const res = await api.post('/api/demandes', fd)
      setSuccess(res.data?.message || 'Demande envoyée avec succès.')
      setTimeout(() => navigate('/etudiant', { replace: true }), 1200)
    } catch (err) {
      const msg = err?.response?.data?.message || 'Erreur lors de l\'envoi.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '24px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 12 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Rédiger une demande</h2>
        <Link to="/etudiant" style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', textDecoration:'none', color:'#111827', background:'#fff' }}>Retour</Link>
      </div>

      {!!error && <div style={{ padding:10, border:'1px solid #fecaca', background:'#fee2e2', color:'#991b1b', borderRadius:10, marginBottom:12 }}>{error}</div>}
      {!!success && <div style={{ padding:10, border:'1px solid #bbf7d0', background:'#dcfce7', color:'#166534', borderRadius:10, marginBottom:12 }}>{success}</div>}

      <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, background:'#fff', boxShadow:'0 1px 2px rgba(0,0,0,0.04)' }}>
      <form onSubmit={onSubmit} style={{ display:'grid', gap:14 }}>
        <div style={{ display:'grid', gap:6 }}>
          <label style={{ color:'#6b7280' }}>Filière</label>
          <select required value={filiere} onChange={(e)=>setFiliere(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }}>
            <option value="">— Sélectionner —</option>
            <option value="MIAGE">MIAGE</option>
            <option value="CCA">CCA</option>
            <option value="ADB">ADB</option>
            <option value="ABF">ABF</option>
             <option value="MID">MID</option>
          </select>
        </div>
        <div style={{ display:'grid', gap:6 }}>
          <label style={{ color:'#6b7280' }}>Objet de la demande</label>
          <input required value={objet} onChange={(e)=>setObjet(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10 }} />
        </div>
        <div style={{ display:'grid', gap:6 }}>
          <label style={{ color:'#6b7280' }}>Motif</label>
          <textarea value={motif} onChange={(e)=>setMotif(e.target.value)} rows={4} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10 }} />
        </div>
        <div style={{ display:'grid', gap:6 }}>
          <label style={{ color:'#6b7280' }}>Niveau d'étude</label>
          <input required value={niveauEtude} onChange={(e)=>setNiveauEtude(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10 }} />
        </div>
        <div style={{ display:'grid', gap:6 }}>
          <label style={{ color:'#6b7280' }}>Matière</label>
          <input value={matiere} onChange={(e)=>setMatiere(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10 }} />
        </div>
        <div style={{ display:'grid', gap:6 }}>
          <label style={{ color:'#6b7280' }}>Nom de l'enseignant</label>
          <select value={enseignantId} onChange={(e)=>setEnseignantId(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }}>
            <option value="">— Sélectionner —</option>
            {teachers.map(t => (
              <option key={t.id} value={t.id}>{t.name} ({t.email})</option>
            ))}
          </select>
        </div>
        <div style={{ display:'grid', gap:6 }}>
          <label style={{ color:'#6b7280' }}>Coordonnées de l'enseignant</label>
          <input value={enseignantCoord} onChange={(e)=>setEnseignantCoord(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10 }} />
        </div>
        <div style={{ display:'grid', gap:6 }}>
          <label style={{ color:'#6b7280' }}>Justification (texte)</label>
          <textarea value={justificationText} onChange={(e)=>setJustificationText(e.target.value)} rows={5} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10 }} />
        </div>
        <div style={{ display:'grid', gap:6 }}>
          <label style={{ color:'#6b7280' }}>Documents justificatifs (upload)</label>
          <input type="file" onChange={(e)=>setJustificationFile(e.target.files[0] || null)} />
        </div>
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
