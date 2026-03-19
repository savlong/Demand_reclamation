import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

export default function DemandesDirecteur() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const [assignRow, setAssignRow] = useState(null)
  const [teacherOptions, setTeacherOptions] = useState([])
  const [teacherId, setTeacherId] = useState('')
  const [assignMsg, setAssignMsg] = useState('')
  const [assignErr, setAssignErr] = useState('')
  const [assignLoading, setAssignLoading] = useState(false)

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
        const res = await api.get('/api/demandes/director/received')
        if (mounted) setItems(res.data || [])
      } catch (e) {
        setError("Impossible de charger les demandes envoyées par la scolarité.")
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  async function openAssign(d) {
    setAssignMsg('')
    setAssignErr('')
    setTeacherOptions([])
    setTeacherId('')
    setAssignRow(d.id)
    try {
      if (d.matiere) {
        const res = await api.get('/api/enseignants', { params: { matiere: d.matiere } })
        setTeacherOptions(res.data || [])
      } else {
        const res = await api.get('/api/enseignants')
        setTeacherOptions(res.data || [])
      }
    } catch (e) {
      setAssignErr("Impossible de charger les enseignants.")
    }
  }

  async function submitAssign(d) {
    setAssignMsg('')
    setAssignErr('')
    if (!teacherId) {
      setAssignErr('Veuillez choisir un enseignant.')
      return
    }
    setAssignLoading(true)
    try {
      await api.post(`/api/demandes/${d.id}/director-assign`, { enseignant_id: Number(teacherId) })
      setAssignMsg("Demande assignée à l'enseignant.")
      setItems(prev => prev.map(x => x.id === d.id ? { ...x, enseignant_id: Number(teacherId), assigned_by: 'directeur', assigned_at: new Date().toISOString() } : x))
      setAssignRow(null)
    } catch (e) {
      setAssignErr(e?.response?.data?.message || "Échec de l'assignation.")
    } finally {
      setAssignLoading(false)
    }
  }

  const filtered = items.filter(d => {
    const nameOk = qName ? (d.user?.name || '').toLowerCase().includes(qName.toLowerCase()) : true
    const objOk = qObjet ? (d.objet || '').toLowerCase().includes(qObjet.toLowerCase()) : true
    const filOk = qFiliere ? (d.filiere || '').toLowerCase().includes(qFiliere.toLowerCase()) : true
    const dateOk = qDate ? (new Date(d.sent_to_director_at || d.created_at).toISOString().slice(0,10) === qDate) : true
    const ineOk = qIne ? (d.user?.ine || '').toLowerCase().includes(qIne.toLowerCase()) : true
    return nameOk && objOk && filOk && dateOk && ineOk
  })

  return (
    <div style={{ maxWidth: 1200, margin:'24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Demandes reçues (scolarité → directeur)</h2>
        <Link to="/directeur" style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', textDecoration:'none', color:'#111827', background:'#fff' }}>Retour</Link>
      </div>

      {loading && <div>Chargement…</div>}
      {error && <div style={{ color:'#b91c1c' }}>{error}</div>}

      {!loading && (
        <>
          <div style={{ display:'grid', gap:8, gridTemplateColumns:'repeat(5, minmax(0, 1fr))', margin:'12px 0' }}>
            <input value={qName} onChange={e=>setQName(e.target.value)} placeholder="Filtrer par nom étudiant" style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }} />
            <input value={qObjet} onChange={e=>setQObjet(e.target.value)} placeholder="Filtrer par objet" style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }} />
            <input value={qFiliere} onChange={e=>setQFiliere(e.target.value)} placeholder="Filtrer par filière" style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }} />
            <input type="date" value={qDate} onChange={e=>setQDate(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }} />
            <input value={qIne} onChange={e=>setQIne(e.target.value)} placeholder="Filtrer par INE" style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }} />
          </div>

          <div style={{ overflowX:'auto', background:'#fff', border:'1px solid #e5e7eb', borderRadius:12 }}>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ background:'#f9fafb' }}>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Objet</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Étudiant</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Filière</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Envoyée le</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Statut</th>
                  <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(d => (
                  <tr key={d.id}>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.objet}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.user?.name || '—'}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.filiere || '—'}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.sent_to_director_at ? new Date(d.sent_to_director_at).toLocaleString() : '-'}</td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>
                      {(() => {
                        const treated = d.status === 'repondu' || !!d.replied_at
                        const directorReplied = !!d.director_reply_text
                        const teacherAnswered = !!d.teacher_reply_text
                        const atTeacher = d.assigned_by === 'directeur' && !!d.assigned_at
                        let text = 'chez le directeur'
                        if (treated) text = 'demande traitée'
                        else if (directorReplied) text = 'chez la scolarité'
                        else if (teacherAnswered) text = 'répondu'
                        else if (atTeacher) text = "traitement chez l'enseignant"
                        const bg = treated ? '#dcfce7' : directorReplied ? '#cffafe' : teacherAnswered ? '#d1fae5' : atTeacher ? '#e0e7ff' : '#e5e7eb'
                        const color = treated ? '#166534' : directorReplied ? '#155e75' : teacherAnswered ? '#065f46' : atTeacher ? '#3730a3' : '#111827'
                        return (
                          <span style={{ display:'inline-block', padding:'4px 10px', borderRadius:9999, fontWeight:600, background:bg, color }}>
                            {text}
                          </span>
                        )
                      })()}
                    </td>
                    <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>
                      <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                        <button onClick={()=>navigate(`/directeur/demandes/${d.id}`)} style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', background:'#fff' }}>Voir</button>
                        <button onClick={()=>openAssign(d)} style={{ padding:'8px 12px', borderRadius:8, background:'#111827', color:'#fff', border:'none' }}>Envoyer à l'enseignant</button>
                      </div>
                      {assignRow === d.id && (
                        <div style={{ display:'grid', gap:8, gridTemplateColumns:'1fr auto', alignItems:'center', marginTop:8 }}>
                          <select value={teacherId} onChange={e=>setTeacherId(e.target.value)} style={{ padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#fff' }}>
                            <option value="">Sélectionner un enseignant…</option>
                            {teacherOptions.map(t => (
                              <option key={t.id} value={t.id}>{t.name} ({t.email})</option>
                            ))}
                          </select>
                          <button disabled={assignLoading || !teacherId} onClick={()=>submitAssign(d)} style={{ padding:'8px 12px', borderRadius:8, background: assignLoading || !teacherId ? '#9ca3af' : '#111827', color:'#fff', border:'none' }}>Envoyer</button>
                          {(assignMsg || assignErr) && (
                            <div style={{ gridColumn:'1 / -1' }}>
                              {assignMsg && <div style={{ color:'#065f46' }}>{assignMsg}</div>}
                              {assignErr && <div style={{ color:'#b91c1c' }}>{assignErr}</div>}
                            </div>
                          )}
                        </div>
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
