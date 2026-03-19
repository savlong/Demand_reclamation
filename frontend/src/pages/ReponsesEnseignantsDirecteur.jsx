import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

export default function ReponsesEnseignantsDirecteur() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // Filtres
  const [qName, setQName] = useState('')
  const [qObjet, setQObjet] = useState('')
  const [qFiliere, setQFiliere] = useState('')
  const [qDate, setQDate] = useState('')
  const [qIne, setQIne] = useState('')

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        // On limite aux demandes envoyées au directeur et qui ont une réponse enseignant
        const res = await api.get('/api/demandes/director/received')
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
    const ineOk = qIne ? (d.user?.ine || '').toLowerCase().includes(qIne.toLowerCase()) : true
    return nameOk && objOk && filOk && dateOk && ineOk
  })

  return (
    <div style={{ maxWidth: 1000, margin: '24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h2>Réponses des enseignants</h2>
        <Link to="/directeur" style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', textDecoration:'none', color:'#111827', background:'#fff' }}>Retour</Link>
      </div>

      {loading && <div>Chargement…</div>}
      {error && <div style={{ color:'#b91c1c' }}>{error}</div>}

      {!loading && (
        <>
          <div style={{ display:'grid', gap:8, gridTemplateColumns:'repeat(5, minmax(0, 1fr))', margin:'12px 0' }}>
            <input value={qName} onChange={e=>setQName(e.target.value)} placeholder="Filtrer par nom étudiant" style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
            <input value={qObjet} onChange={e=>setQObjet(e.target.value)} placeholder="Filtrer par objet" style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
            <input value={qFiliere} onChange={e=>setQFiliere(e.target.value)} placeholder="Filtrer par filière" style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
            <input type="date" value={qDate} onChange={e=>setQDate(e.target.value)} style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
            <input value={qIne} onChange={e=>setQIne(e.target.value)} placeholder="Filtrer par INE" style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
          </div>

          <div style={{ overflowX:'auto', background:'#fff', border:'1px solid #e5e7eb', borderRadius:12 }}>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ background:'#f9fafb' }}>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Objet</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Étudiant</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Réponse enseignant</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Date</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(d => (
                  <tr key={d.id}>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.objet}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.user?.name || '—'}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12, maxWidth:380, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{d.teacher_reply_text}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.teacher_replied_at ? new Date(d.teacher_replied_at).toLocaleString() : ''}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12, display:'flex', gap:8, flexWrap:'wrap' }}>
                      <button onClick={()=>navigate(`/directeur/demandes/${d.id}`, { state: { showTeacherReplyOnly: true } })} style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', background:'#fff' }}>Voir</button>
                      <button onClick={()=>navigate(`/directeur/demandes/${d.id}/reply`)} style={{ padding:'8px 12px', borderRadius:8, background:'#111827', color:'#fff', border:'none' }}>Répondre à la scolarité</button>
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
