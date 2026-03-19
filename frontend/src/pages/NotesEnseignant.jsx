import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'

export default function NotesEnseignant() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [qStudent, setQStudent] = useState('')
  const [qIne, setQIne] = useState('')
  const [savingId, setSavingId] = useState(null)
  const [edit, setEdit] = useState({}) // id -> valeur string

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const res = await api.get('/api/notes/teacher')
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
      const ine = (n.user?.ine || '').toLowerCase()
      const a = qStudent ? student.includes(qStudent.toLowerCase()) : true
      const b = qIne ? ine.includes(qIne.toLowerCase()) : true
      return a && b
    })
  }, [notes, qStudent, qIne])

  const startEdit = (n) => setEdit({ ...edit, [n.id]: String(n.valeur) })
  const cancelEdit = (id) => setEdit(prev => { const cp = { ...prev }; delete cp[id]; return cp })
  const onChangeVal = (id, v) => setEdit(prev => ({ ...prev, [id]: v }))

  const save = async (id) => {
    setSavingId(id)
    try {
      const valeur = Number(edit[id])
      const res = await api.put(`/api/notes/${id}/teacher`, { valeur })
      setNotes(prev => prev.map(x => x.id === id ? res.data : x))
      cancelEdit(id)
    } catch (e) {
      setError(e?.response?.data?.message || "Échec de la mise à jour de la note.")
    } finally {
      setSavingId(null)
    }
  }

  return (
    <div style={{ maxWidth: 1000, margin:'24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Notes de ma matière</h2>
        <Link to="/enseignant" style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', textDecoration:'none', color:'#111827', background:'#fff' }}>Retour</Link>
      </div>

      {loading && <div>Chargement…</div>}
      {error && <div style={{ color:'#b91c1c' }}>{error}</div>}

      {!loading && (
        <>
          <div style={{ display:'grid', gap:8, gridTemplateColumns:'1fr 1fr', margin:'12px 0' }}>
            <input value={qStudent} onChange={e=>setQStudent(e.target.value)} placeholder="Filtrer par étudiant" style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
            <input value={qIne} onChange={e=>setQIne(e.target.value)} placeholder="Filtrer par INE" style={{ padding:8, border:'1px solid #e5e7eb', borderRadius:6 }} />
          </div>

          <div style={{ overflowX:'auto', background:'#fff', border:'1px solid #e5e7eb', borderRadius:12 }}>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ background:'#f9fafb' }}>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Étudiant</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Matière</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Note</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(n => (
                  <tr key={n.id}>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{n.user?.name} ({n.user?.email})</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{n.matiere}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>
                      {edit[n.id] !== undefined ? (
                        <input type="number" min="0" max="20" step="0.25" value={edit[n.id]} onChange={e=>onChangeVal(n.id, e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, width:120 }} />
                      ) : (
                        n.valeur
                      )}
                    </td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>
                      {edit[n.id] !== undefined ? (
                        <div style={{ display:'flex', gap:8 }}>
                          <button disabled={savingId===n.id} onClick={()=>save(n.id)} style={{ padding:'8px 12px', borderRadius:8, background: savingId===n.id ? '#9ca3af' : '#111827', color:'#fff', border:'none' }}>Enregistrer</button>
                          <button onClick={()=>cancelEdit(n.id)} style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', background:'#fff' }}>Annuler</button>
                        </div>
                      ) : (
                        <button onClick={()=>startEdit(n)} style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', background:'#fff' }}>Modifier</button>
                      )}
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
