import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'

export default function NotesDirecteur() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [qStudent, setQStudent] = useState('')
  const [qMatiere, setQMatiere] = useState('')
  const [qIne, setQIne] = useState('')

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const res = await api.get('/api/notes/director')
        if (mounted) setNotes(res.data || [])
      } catch (e) {
        setError("Impossible de charger les notes.")
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  const filtered = useMemo(() => {
    return (notes || []).filter(n => {
      const student = (n.user?.name || '').toLowerCase()
      const matiere = (n.matiere || '').toLowerCase()
      const ine = (n.user?.ine || '').toLowerCase()
      const a = qStudent ? student.includes(qStudent.toLowerCase()) : true
      const b = qMatiere ? matiere.includes(qMatiere.toLowerCase()) : true
      const c = qIne ? ine.includes(qIne.toLowerCase()) : true
      return a && b && c
    })
  }, [notes, qStudent, qMatiere])

  return (
    <div style={{ maxWidth: 1100, margin:'24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Notes des étudiants</h2>
        <Link to="/directeur" style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', textDecoration:'none', color:'#111827', background:'#fff' }}>Retour</Link>
      </div>

      {loading && <div>Chargement…</div>}
      {error && <div style={{ color:'#b91c1c' }}>{error}</div>}

      {!loading && (
        <>
          <div style={{ display:'grid', gap:8, gridTemplateColumns:'1fr 1fr 1fr', margin:'12px 0' }}>
            <input value={qStudent} onChange={e=>setQStudent(e.target.value)} placeholder="Filtrer par étudiant" style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
            <input value={qMatiere} onChange={e=>setQMatiere(e.target.value)} placeholder="Filtrer par matière" style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
            <input value={qIne} onChange={e=>setQIne(e.target.value)} placeholder="Filtrer par INE" style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
          </div>

          <div style={{ overflowX:'auto', background:'#fff', border:'1px solid #e5e7eb', borderRadius:12 }}>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ background:'#f9fafb' }}>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Étudiant</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Matière</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Note</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(n => (
                  <tr key={n.id}>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{n.user?.name} ({n.user?.email})</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{n.matiere}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{n.valeur}</td>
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
