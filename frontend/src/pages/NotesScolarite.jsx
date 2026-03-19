import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'

export default function NotesScolarite() {
  const [notes, setNotes] = useState([])
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Add form
  const [newUserId, setNewUserId] = useState('')
  const [newMatiere, setNewMatiere] = useState('')
  const [newValeur, setNewValeur] = useState('')
  const [saving, setSaving] = useState(false)

  // Edit state
  const [editId, setEditId] = useState(null)
  const [editMatiere, setEditMatiere] = useState('')
  const [editValeur, setEditValeur] = useState('')
  const [editSaving, setEditSaving] = useState(false)

  // Filters (optional)
  const [qStudent, setQStudent] = useState('')
  const [qMatiere, setQMatiere] = useState('')
  const [qIne, setQIne] = useState('')

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const [nres, sres] = await Promise.all([
          api.get('/api/notes'),
          api.get('/api/students'),
        ])
        if (mounted) {
          setNotes(nres.data || [])
          setStudents(sres.data || [])
        }
      } catch (e) {
        setError("Impossible de charger les notes.")
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  const onAdd = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = { user_id: Number(newUserId), matiere: newMatiere.trim(), valeur: Number(newValeur) }
      const res = await api.post('/api/notes', payload)
      setNotes(prev => [res.data, ...prev])
      setNewUserId(''); setNewMatiere(''); setNewValeur('')
    } catch (e) {
      setError(e?.response?.data?.message || "Échec de l'ajout de la note.")
    } finally {
      setSaving(false)
    }
  }

  const startEdit = (n) => {
    setEditId(n.id)
    setEditMatiere(n.matiere)
    setEditValeur(String(n.valeur))
  }

  const cancelEdit = () => {
    setEditId(null)
    setEditMatiere('')
    setEditValeur('')
  }

  const submitEdit = async (id) => {
    setEditSaving(true)
    try {
      const res = await api.put(`/api/notes/${id}`, { matiere: editMatiere.trim(), valeur: Number(editValeur) })
      setNotes(prev => prev.map(x => x.id === id ? res.data : x))
      cancelEdit()
    } catch (e) {
      setError(e?.response?.data?.message || "Échec de la modification de la note.")
    } finally {
      setEditSaving(false)
    }
  }

  const filtered = useMemo(() => {
    return notes.filter(n => {
      const studentName = (n.user?.name || '').toLowerCase()
      const matiere = (n.matiere || '').toLowerCase()
      const ine = (n.user?.ine || '').toLowerCase()
      const a = qStudent ? studentName.includes(qStudent.toLowerCase()) : true
      const b = qMatiere ? matiere.includes(qMatiere.toLowerCase()) : true
      const c = qIne ? ine.includes(qIne.toLowerCase()) : true
      return a && b && c
    })
  }, [notes, qStudent, qMatiere, qIne])

  return (
    <div style={{ maxWidth: 1100, margin:'24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Notes des étudiants</h2>
        <Link to="/scolarite" style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', textDecoration:'none', color:'#111827', background:'#fff' }}>Retour</Link>
      </div>

      {loading && <div>Chargement…</div>}
      {error && <div style={{ color:'#b91c1c' }}>{error}</div>}

      {!loading && (
        <>
          <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, background:'#fff', boxShadow:'0 1px 2px rgba(0,0,0,0.04)', marginBottom:12 }}>
            <form onSubmit={onAdd} style={{ display:'grid', gap:12, gridTemplateColumns:'1fr 1fr 1fr auto' }}>
              <select required value={newUserId} onChange={e=>setNewUserId(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10 }}>
                <option value="">Sélectionner un étudiant…</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.email})</option>
                ))}
              </select>
              <input required value={newMatiere} onChange={e=>setNewMatiere(e.target.value)} placeholder="Matière" style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10 }} />
              <input required type="number" min="0" max="20" step="0.25" value={newValeur} onChange={e=>setNewValeur(e.target.value)} placeholder="Note (0-20)" style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10 }} />
              <button disabled={saving || !newUserId || !newMatiere || !newValeur} type="submit" style={{ padding:'10px 14px', borderRadius:10, background: saving ? '#9ca3af' : '#111827', color:'#fff', border:'none' }}>Ajouter</button>
            </form>
          </div>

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
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(n => (
                  <tr key={n.id}>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{n.user?.name} ({n.user?.email})</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>
                      {editId === n.id ? (
                        <input value={editMatiere} onChange={e=>setEditMatiere(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10 }} />
                      ) : (
                        n.matiere
                      )}
                    </td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>
                      {editId === n.id ? (
                        <input type="number" min="0" max="20" step="0.25" value={editValeur} onChange={e=>setEditValeur(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, width:120 }} />
                      ) : (
                        n.valeur
                      )}
                    </td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>
                      {editId === n.id ? (
                        <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                          <button disabled={editSaving} onClick={()=>submitEdit(n.id)} style={{ padding:'8px 12px', borderRadius:8, background: editSaving ? '#9ca3af' : '#111827', color:'#fff', border:'none' }}>Enregistrer</button>
                          <button onClick={cancelEdit} style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', background:'#fff' }}>Annuler</button>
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
