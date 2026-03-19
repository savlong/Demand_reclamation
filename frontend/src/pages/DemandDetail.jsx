import React, { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import api from '../api'

export default function DemandDetail() {
  const { id } = useParams()
  const location = useLocation()
  const isDirectorView = location.pathname.startsWith('/directeur')
  const isScolariteView = location.pathname.startsWith('/scolarite')
  const isStudentView = location.pathname.startsWith('/etudiant')
  const showDirectorReplyOnly = !!(location.state && location.state.showDirectorReplyOnly)
  const showTeacherReplyOnly = !!(location.state && location.state.showTeacherReplyOnly)
  const showScolariteReplyOnly = !!(location.state && location.state.showScolariteReplyOnly)
  const backPath = location.pathname.startsWith('/etudiant')
    ? '/etudiant'
    : location.pathname.startsWith('/enseignant')
      ? '/enseignant'
      : location.pathname.startsWith('/directeur')
        ? '/directeur'
        : '/scolarite'
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const res = await api.get(`/api/demandes/${id}`)
        if (mounted) setItem(res.data)
      } catch (e) {
        setError("Impossible de charger la demande.")
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [id])

  if (loading) return <div style={{ padding: 16 }}>Chargement…</div>
  if (error) return (
    <div style={{ padding: 16 }}>
      <div style={{ color:'#b91c1c' }}>{error}</div>
      <Link to={backPath}>Retour</Link>
    </div>
  )
  if (!item) return null

  return (
    <div style={{ maxWidth: 960, margin: '24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Détail de la demande</h2>
        <Link to={backPath} style={{ padding:'8px 12px', borderRadius:8, border:'1px solid #e5e7eb', textDecoration:'none', color:'#111827', background:'#fff' }}>Retour</Link>
      </div>

      <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, background:'#fff', boxShadow:'0 1px 2px rgba(0,0,0,0.04)' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:12 }}>
          <div><span style={{ color:'#6b7280' }}>Étudiant</span><div style={{ fontWeight:600 }}>{item.user ? `${item.user.name} (${item.user.email})` : '—'}</div></div>
          <div><span style={{ color:'#6b7280' }}>Filière</span><div style={{ fontWeight:600 }}>{item.filiere}</div></div>
          <div><span style={{ color:'#6b7280' }}>Niveau</span><div style={{ fontWeight:600 }}>{item.niveau_etude}</div></div>
          <div><span style={{ color:'#6b7280' }}>Matière</span><div style={{ fontWeight:600 }}>{item.matiere || '-'}</div></div>
          <div style={{ gridColumn:'1 / -1' }}><span style={{ color:'#6b7280' }}>Objet</span><div style={{ fontWeight:600 }}>{item.objet}</div></div>
          <div style={{ gridColumn:'1 / -1' }}><span style={{ color:'#6b7280' }}>Motif</span><div style={{ fontWeight:600, whiteSpace:'pre-wrap' }}>{item.motif || '-'}</div></div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:12 }}>
          <div><span style={{ color:'#6b7280' }}>Enseignant</span><div style={{ fontWeight:600 }}>{item.enseignant ? `${item.enseignant.name} (${item.enseignant.email})` : '-'}</div></div>
          <div><span style={{ color:'#6b7280' }}>Coordonnées enseignant</span><div style={{ fontWeight:600 }}>{item.enseignant_coordonnees || '-'}</div></div>
        </div>

        <div style={{ marginBottom:12 }}>
          <span style={{ color:'#6b7280' }}>Justification</span>
          <div style={{ fontWeight:600, whiteSpace:'pre-wrap' }}>{item.justification_text || '-'}</div>
          {item.justification_path && (
            <div style={{ marginTop:8, display:'flex', alignItems:'center', gap:8 }}>
              <span style={{ color:'#6b7280' }}>Fichier</span> <span style={{ color:'#374151' }}>{item.justification_path}</span>
              <a
                href={`${api.defaults.baseURL}/storage/${item.justification_path}`}
                target="_blank" rel="noreferrer"
                style={{ padding:'8px 12px', border:'1px solid #e5e7eb', borderRadius:8, textDecoration:'none', color:'#111827', background:'#f9fafb' }}
              >Télécharger</a>
            </div>
          )}
        </div>

        <div style={{ marginBottom:12 }}>
          <span style={{ color:'#6b7280' }}>Statut</span>
          <div>
            <span style={{ display:'inline-block', marginTop:6, padding:'4px 10px', borderRadius:9999, fontWeight:600, background: item.status === 'repondu' ? '#dcfce7' : '#fee2e2', color: item.status === 'repondu' ? '#166534' : '#991b1b' }}>
              {item.status === 'repondu' ? 'Répondu' : 'En attente'}
            </span>
          </div>
        </div>

        {/* Affichage des réponses contrôlé par le contexte */}
        {isScolariteView && showDirectorReplyOnly && item.director_reply_text && (
          <div style={{ marginTop:12, paddingTop:12, borderTop:'1px solid #f3f4f6' }}>
            <div style={{ color:'#6b7280' }}>Réponse directeur</div>
            <div style={{ fontWeight:600, whiteSpace:'pre-wrap' }}>{item.director_reply_text}</div>
            <div style={{ color:'#6b7280', fontSize:13 }}>{item.director_replied_at ? new Date(item.director_replied_at).toLocaleString() : ''}</div>
            {item.director_reply_path && (
              <div style={{ marginTop:8 }}>
                <a
                  href={`${api.defaults.baseURL}/storage/${item.director_reply_path}`}
                  target="_blank" rel="noreferrer"
                  style={{ padding:'8px 12px', border:'1px solid #e5e7eb', borderRadius:8, textDecoration:'none', color:'#111827', background:'#f9fafb' }}
                >Télécharger la pièce jointe</a>
              </div>
            )}
          </div>
        )}

        {isDirectorView && showTeacherReplyOnly && item.teacher_reply_text && (
          <div style={{ marginTop:12, paddingTop:12, borderTop:'1px solid #f3f4f6' }}>
            <div style={{ color:'#6b7280' }}>Réponse enseignant</div>
            <div style={{ fontWeight:600, whiteSpace:'pre-wrap' }}>{item.teacher_reply_text}</div>
            <div style={{ color:'#6b7280', fontSize:13 }}>{item.teacher_replied_at ? new Date(item.teacher_replied_at).toLocaleString() : ''}</div>
            {item.teacher_reply_path && (
              <div style={{ marginTop:8 }}>
                <a
                  href={`${api.defaults.baseURL}/storage/${item.teacher_reply_path}`}
                  target="_blank" rel="noreferrer"
                  style={{ padding:'8px 12px', border:'1px solid #e5e7eb', borderRadius:8, textDecoration:'none', color:'#111827', background:'#f9fafb' }}
                >Télécharger la pièce jointe</a>
              </div>
            )}
          </div>
        )}

        {isStudentView && showScolariteReplyOnly && item.reply_text && (
          <div style={{ marginTop:12, paddingTop:12, borderTop:'1px solid #f3f4f6' }}>
            <div style={{ color:'#6b7280' }}>Réponse scolarité</div>
            <div style={{ fontWeight:600, whiteSpace:'pre-wrap' }}>{item.reply_text}</div>
            <div style={{ color:'#6b7280', fontSize:13 }}>{item.replied_at ? new Date(item.replied_at).toLocaleString() : ''}</div>
            {item.scolarite_reply_path && (
              <div style={{ marginTop:8 }}>
                <a
                  href={`${api.defaults.baseURL}/storage/${item.scolarite_reply_path}`}
                  target="_blank" rel="noreferrer"
                  style={{ padding:'8px 12px', border:'1px solid #e5e7eb', borderRadius:8, textDecoration:'none', color:'#111827', background:'#f9fafb' }}
                >Télécharger la pièce jointe</a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
