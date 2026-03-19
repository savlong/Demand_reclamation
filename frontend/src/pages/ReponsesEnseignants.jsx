import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

export default function ReponsesEnseignants() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // Filtres
  const [qName, setQName] = useState('')
  const [qObjet, setQObjet] = useState('')
  const [qFiliere, setQFiliere] = useState('')
  const [qDate, setQDate] = useState('')

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const res = await api.get('/api/demandes/all')
        const withTeacherReply = (res.data || []).filter(d => !!d.teacher_reply_text)
        if (mounted) setItems(withTeacherReply)
      } catch (e) {
        setError("Impossible de charger les réponses des enseignants.")
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  const filtered = items.filter(d => {
    const nameOk = qName ? (d.user?.name || '').toLowerCase().includes(qName.toLowerCase()) : true
    const objOk = qObjet ? (d.objet || '').toLowerCase().includes(qObjet.toLowerCase()) : true
    const filOk = qFiliere ? (d.filiere || '').toLowerCase().includes(qFiliere.toLowerCase()) : true
    const dateOk = qDate ? (new Date(d.teacher_replied_at).toISOString().slice(0,10) === qDate) : true
    return nameOk && objOk && filOk && dateOk
  })

  return (
    <div style={{ maxWidth: 1000, margin: '24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h2>Réponses des enseignants</h2>
        <Link to="/scolarite">Retour</Link>
      </div>

      {loading && <div>Chargement…</div>}
      {error && <div style={{ color:'#b91c1c' }}>{error}</div>}

      {!loading && (
        <>
          <div style={{ display:'grid', gap:8, gridTemplateColumns:'repeat(4, minmax(0, 1fr))', margin:'12px 0' }}>
            <input value={qName} onChange={e=>setQName(e.target.value)} placeholder="Filtrer par nom étudiant" style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
            <input value={qObjet} onChange={e=>setQObjet(e.target.value)} placeholder="Filtrer par objet" style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
            <input value={qFiliere} onChange={e=>setQFiliere(e.target.value)} placeholder="Filtrer par filière" style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
            <input type="date" value={qDate} onChange={e=>setQDate(e.target.value)} style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
          </div>

          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:8 }}>Objet</th>
                <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:8 }}>Étudiant</th>
                <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:8 }}>Réponse enseignant</th>
                <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:8 }}>Date</th>
                <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:8 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(d => (
                <tr key={d.id}>
                  <td style={{ borderBottom:'1px solid #f3f4f6', padding:8 }}>{d.objet}</td>
                  <td style={{ borderBottom:'1px solid #f3f4f6', padding:8 }}>{d.user?.name || '—'}</td>
                  <td style={{ borderBottom:'1px solid #f3f4f6', padding:8, maxWidth:380, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{d.teacher_reply_text}</td>
                  <td style={{ borderBottom:'1px solid #f3f4f6', padding:8 }}>{d.teacher_replied_at ? new Date(d.teacher_replied_at).toLocaleString() : ''}</td>
                  <td style={{ borderBottom:'1px solid #f3f4f6', padding:8, display:'flex', gap:8 }}>
                    <button onClick={()=>navigate(`/scolarite/demandes/${d.id}`)} style={{ padding:'6px 10px' }}>Voir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  )
}
