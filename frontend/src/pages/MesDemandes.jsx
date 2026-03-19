import React, { useEffect, useState } from 'react'
import api from '../api'
import { Link, useNavigate } from 'react-router-dom'

export default function MesDemandes() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const res = await api.get('/api/demandes')
        if (mounted) setItems(res.data || [])
      } catch (e) {
        setError("Impossible de charger vos demandes.")
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  return (
    <div style={{ maxWidth: 1200, margin: '24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Mes demandes</h2>
        <Link to="/etudiant" style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', textDecoration:'none', color:'#111827', background:'#fff' }}>Retour</Link>
      </div>

      {loading && <div>Chargement…</div>}
      {error && <div style={{ color:'#b91c1c' }}>{error}</div>}

      {!loading && items.length === 0 && (
        <div style={{ padding:16, border:'1px solid #e5e7eb', borderRadius:12, background:'#fff', color:'#6b7280' }}>
          Vous n'avez pas encore de demande.
        </div>
      )}

      {!loading && items.length > 0 && (
        <div style={{ overflowX:'auto', background:'#fff', border:'1px solid #e5e7eb', borderRadius:12 }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:'#f9fafb' }}>
                <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Objet</th>
                <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Filière</th>
                <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Niveau</th>
                <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Statut</th>
                <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Créée le</th>
                <th style={{ textAlign:'left', borderBottom:'1px solid #e5e7eb', padding:12, fontWeight:600 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map(d => (
                <tr key={d.id}>
                  <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.objet}</td>
                  <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.filiere}</td>
                  <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{d.niveau_etude}</td>
                  <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>
                    {(() => {
                      const treated = d.status === 'repondu' || !!d.replied_at
                      const waitingScolarite = !!d.teacher_reply_text && !d.replied_at
                      const atTeacher = d.assigned_by === 'directeur' && !!d.assigned_at
                      const atDirector = !!d.sent_to_director_at
                      let text = 'traitement à la scolarité'
                      if (treated) text = 'demande traitée'
                      else if (waitingScolarite) text = 'en attente de réponse'
                      else if (atTeacher) text = "traitement chez l'enseignant"
                      else if (atDirector) text = 'traitement chez le directeur'
                      const bg = treated ? '#dcfce7' : waitingScolarite ? '#fef9c3' : atTeacher ? '#e0e7ff' : atDirector ? '#cffafe' : '#fee2e2'
                      const color = treated ? '#166534' : waitingScolarite ? '#854d0e' : atTeacher ? '#3730a3' : atDirector ? '#155e75' : '#991b1b'
                      return (
                        <span style={{ display:'inline-block', padding:'4px 10px', borderRadius:9999, fontWeight:600, background:bg, color }}>
                          {text}
                        </span>
                      )
                    })()}
                  </td>
                  <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>{new Date(d.created_at).toLocaleString()}</td>
                  <td style={{ borderBottom:'1px solid #f3f4f6', padding:12 }}>
                    <button onClick={()=>navigate(`/etudiant/demandes/${d.id}`, { state: { showScolariteReplyOnly: true } })} style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', background:'#fff' }}>Voir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
