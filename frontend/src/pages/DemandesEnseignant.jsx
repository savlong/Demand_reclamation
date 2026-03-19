import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

export default function DemandesEnseignant() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // Filtres
  const [qName, setQName] = useState('')
  const [qObjet, setQObjet] = useState('')
  const [qFiliere, setQFiliere] = useState('')
  const [qDate, setQDate] = useState('')
  const [qStatus, setQStatus] = useState('')
  const [qIne, setQIne] = useState('')

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const res = await api.get('/api/demandes/assigned/me')
        if (mounted) setItems(res.data || [])
      } catch (e) {
        setError("Impossible de charger les demandes reçues.")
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
    const dateOk = qDate ? (new Date(d.created_at).toISOString().slice(0,10) === qDate) : true
    const statusOk = qStatus ? (d.status === qStatus) : true
    const ineOk = qIne ? (d.user?.ine || '').toLowerCase().includes(qIne.toLowerCase()) : true
    return nameOk && objOk && filOk && dateOk && statusOk && ineOk
  })

  return (
    <div style={{ maxWidth: 1200, margin: '24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Demandes reçues</h2>
        <Link to="/enseignant" style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', textDecoration:'none', color:'#111827', background:'#fff' }}>Retour</Link>
      </div>

      {loading && <div>Chargement…</div>}
      {error && <div style={{ color:'#b91c1c' }}>{error}</div>}

      {!loading && (
        <>
          <div style={{ display:'grid', gap:8, gridTemplateColumns:'repeat(6, minmax(0, 1fr))', margin:'12px 0' }}>
            <input value={qName} onChange={e=>setQName(e.target.value)} placeholder="Filtrer par nom étudiant" style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }} />
            <input value={qObjet} onChange={e=>setQObjet(e.target.value)} placeholder="Filtrer par objet" style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }} />
            <input value={qFiliere} onChange={e=>setQFiliere(e.target.value)} placeholder="Filtrer par filière" style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }} />
            <input type="date" value={qDate} onChange={e=>setQDate(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }} />
            <select value={qStatus} onChange={e=>setQStatus(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }}>
              <option value="">Statut (tous)</option>
              <option value="en_attente">En attente</option>
              <option value="repondu">Répondu</option>
            </select>
            <input value={qIne} onChange={e=>setQIne(e.target.value)} placeholder="Filtrer par INE" style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }} />
          </div>

          <div style={{ overflowX:'auto', background:'#fff', border:'1px solid #e5e7eb', borderRadius:12 }}>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ background:'#f9fafb' }}>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Objet</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Étudiant</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Email</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Statut</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(d => (
                  <tr key={d.id}>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.objet}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.user?.name || '—'}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.user?.email || '—'}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>
                      {(() => {
                        const treated = !!d.teacher_reply_text
                        const text = treated ? 'demande traitée' : 'en attente de traitement'
                        const bg = treated ? '#dcfce7' : '#e5e7eb'
                        const color = treated ? '#166534' : '#111827'
                        return (
                          <span style={{ display:'inline-block', padding:'4px 10px', borderRadius:9999, fontWeight:600, background:bg, color }}>
                            {text}
                          </span>
                        )
                      })()}
                    </td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12, display:'flex', gap:8 }}>
                      <button onClick={()=>navigate(`/enseignant/demandes/${d.id}`)} style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', background:'#fff' }}>Voir</button>
                      <button onClick={()=>navigate(`/enseignant/demandes/${d.id}/reply`)} style={{ padding:'8px 12px', borderRadius:8, background:'#111827', color:'#fff', border:'none' }}>Répondre</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}
