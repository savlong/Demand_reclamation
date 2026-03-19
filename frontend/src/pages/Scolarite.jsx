import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

export default function Scolarite() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // Filtres
  const [qName, setQName] = useState('')
  const [qObjet, setQObjet] = useState('')
  const [qFiliere, setQFiliere] = useState('')
  const [qDate, setQDate] = useState('') // yyyy-mm-dd
  const [qStatus, setQStatus] = useState('') // en_attente | repondu
  const [qIne, setQIne] = useState('') // INE

  // Envoi à l'enseignant
  const [assignId, setAssignId] = useState('')
  const [teacherOptions, setTeacherOptions] = useState([])
  const [teacherId, setTeacherId] = useState('')
  const [assignMsg, setAssignMsg] = useState('')
  const [assignErr, setAssignErr] = useState('')
  const [assignLoading, setAssignLoading] = useState(false)
  const [sendDirMsg, setSendDirMsg] = useState('')
  const [sendDirErr, setSendDirErr] = useState('')

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const res = await api.get('/api/demandes/all')
        if (mounted) setItems(res.data || [])
      } catch (e) {
        setError('Impossible de charger les demandes.')
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  const onDelete = async (id) => {
    if (!confirm('Supprimer cette demande ?')) return
    await api.delete(`/api/demandes/${id}`)
    setItems(items => items.filter(x => x.id !== id))
  }

  const filtered = items.filter(d => {
    const nameOk = qName ? (d.user?.name || '').toLowerCase().includes(qName.toLowerCase()) : true
    const objOk = qObjet ? (d.objet || '').toLowerCase().includes(qObjet.toLowerCase()) : true
    const filOk = qFiliere ? (d.filiere || '').toLowerCase().includes(qFiliere.toLowerCase()) : true
    const dateOk = qDate ? (new Date(d.created_at).toISOString().slice(0,10) === qDate) : true
    const statusOk = qStatus ? (d.status === qStatus) : true
    const ineOk = qIne ? (d.user?.ine || '').toLowerCase().includes(qIne.toLowerCase()) : true
    return nameOk && objOk && filOk && dateOk && statusOk && ineOk
  })

  // Charger les enseignants selon la matière de la demande choisie
  useEffect(() => {
    async function loadTeachers() {
      setTeacherOptions([])
      setTeacherId('')
      setAssignMsg('')
      setAssignErr('')
      if (!assignId) return
      const selected = items.find(x => String(x.id) === String(assignId))
      if (!selected) return
      if (!selected.matiere) {
        setAssignErr("Cette demande n'a pas de matière renseignée.")
        return
      }
      try {
        const res = await api.get('/api/enseignants', { params: { matiere: selected.matiere } })
        setTeacherOptions(res.data || [])
      } catch (e) {
        setAssignErr("Impossible de charger les enseignants pour cette matière.")
      }
    }
    loadTeachers()
  }, [assignId, items])

  const onAssign = async (e) => {
    e.preventDefault()
    setAssignMsg('')
    setAssignErr('')
    if (!assignId || !teacherId) {
      setAssignErr('Veuillez choisir une demande et un enseignant.')
      return
    }
    setAssignLoading(true)
    try {
      await api.post(`/api/demandes/${assignId}/assign`, { enseignant_id: Number(teacherId) })
      setAssignMsg('Demande envoyée à l\'enseignant.')
      // mettre à jour localement l'enseignant affecté
      setItems(prev => prev.map(x => x.id === Number(assignId) ? { ...x, enseignant_id: Number(teacherId) } : x))
    } catch (e) {
      setAssignErr(e?.response?.data?.message || "Échec de l'envoi à l'enseignant.")
    } finally {
      setAssignLoading(false)
    }
  }

  const onSendToDirector = async (id) => {
    setSendDirMsg('')
    setSendDirErr('')
    try {
      await api.post(`/api/demandes/${id}/send-to-director`)
      setSendDirMsg('Demande envoyée au directeur.')
      setItems(prev => prev.map(x => x.id === id ? { ...x, sent_to_director_at: new Date().toISOString() } : x))
    } catch (e) {
      setSendDirErr(e?.response?.data?.message || "Échec de l'envoi au directeur.")
    }
  }

  return (
    <div style={{ maxWidth: 1200, margin:'24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:12 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Accueil Scolarité</h2>
        <span style={{ color:'#6b7280' }}>Espace dédié au service de scolarité</span>
      </div>

      {loading && <div>Chargement…</div>}
      {error && <div style={{ color:'#b91c1c' }}>{error}</div>}

      {!loading && (
        <>
        <div style={{ display:'flex', justifyContent:'flex-end', margin:'8px 0' }}>
          <button onClick={()=>navigate('/scolarite/reponses-directeur')} style={{ padding:'10px 14px', borderRadius:10, background:'#111827', color:'#fff', border:'none' }}>
            Voir les réponses du directeur
          </button>
        </div>
        {(sendDirMsg || sendDirErr) && (
          <div style={{ marginTop:8 }}>
            {sendDirMsg && <div style={{ color:'#065f46' }}>{sendDirMsg}</div>}
            {sendDirErr && <div style={{ color:'#b91c1c' }}>{sendDirErr}</div>}
          </div>
        )}
        <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, margin:'12px 0', background:'#fff', boxShadow:'0 1px 2px rgba(0,0,0,0.04)' }}>
          <h3 style={{ marginTop:0, marginBottom:12 }}>Notes des étudiants</h3>
          <div style={{ color:'#6b7280', marginBottom:12 }}>Consulter, ajouter et modifier les notes par matière.</div>
          <button onClick={()=>navigate('/scolarite/notes')} style={{ padding:'10px 14px', borderRadius:10, background:'#111827', color:'#fff', border:'none' }}>Ouvrir</button>
        </div>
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
                    const treated = d.status === 'repondu' || !!d.replied_at
                    const directorTreated = !!d.director_reply_text
                    const teacherAnswered = !!d.teacher_reply_text
                    const atTeacher = d.assigned_by === 'directeur' && !!d.assigned_at
                    const atDirector = !!d.sent_to_director_at
                    let text = 'traitement à la scolarité'
                    if (treated) text = 'demande traitée'
                    else if (directorTreated) text = 'demande traitée par le directeur'
                    else if (teacherAnswered) text = "en attente d'instruction du directeur"
                    else if (atTeacher) text = "traitement chez l'enseignant"
                    else if (atDirector) text = 'traitement chez le directeur'
                    const bg = treated ? '#dcfce7' : directorTreated ? '#d1fae5' : teacherAnswered ? '#fef9c3' : atTeacher ? '#e0e7ff' : atDirector ? '#cffafe' : '#e5e7eb'
                    const color = treated ? '#166534' : directorTreated ? '#065f46' : teacherAnswered ? '#854d0e' : atTeacher ? '#3730a3' : atDirector ? '#155e75' : '#111827'
                    return (
                      <span style={{ display:'inline-block', padding:'4px 10px', borderRadius:9999, fontWeight:600, background:bg, color }}>
                        {text}
                      </span>
                    )
                  })()}
                </td>
                <td style={{ borderBottom:'1px solid #f3f4f6', padding:12, display:'flex', gap:8, flexWrap:'wrap' }}>
                  <button onClick={()=>navigate(`/scolarite/demandes/${d.id}`)} style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', background:'#fff' }}>Voir</button>
                  <button onClick={()=>navigate(`/scolarite/demandes/${d.id}/reply`)} style={{ padding:'8px 12px', borderRadius:8, background:'#111827', color:'#fff', border:'none' }}>Répondre</button>
                  <button onClick={()=>onSendToDirector(d.id)} style={{ padding:'8px 12px', borderRadius:8, background:'#1f2937', color:'#fff', border:'none' }}>Envoyer au directeur</button>
                  <button onClick={()=>onDelete(d.id)} style={{ padding:'8px 12px', borderRadius:8, background:'#fee2e2', border:'1px solid #fecaca' }}>Supprimer</button>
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
