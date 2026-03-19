import React, { useEffect, useState } from 'react'
import api from '../api'
import { Link } from 'react-router-dom'

export default function DemandesScolarite() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const res = await api.get('/api/demandes/all')
        if (mounted) setItems(res.data || [])
      } catch (e) {
        setError("Impossible de charger les demandes.")
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  return (
    <div style={{ maxWidth: 1000, margin: '24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h2>Demandes des étudiants</h2>
        <Link to="/scolarite">Retour</Link>
      </div>

      {loading && <div>Chargement…</div>}
      {error && <div style={{ color:'#b91c1c' }}>{error}</div>}

      {!loading && items.length === 0 && <div>Aucune demande pour le moment.</div>}

      <div style={{ display:'grid', gap:12 }}>
        {items.map(d => (
          <div key={d.id} style={{ border:'1px solid #e5e7eb', borderRadius:8, padding:12 }}>
            <div style={{ display:'flex', justifyContent:'space-between' }}>
              <b>{d.objet}</b>
              <span style={{ fontSize:12, color:'#6b7280' }}>{new Date(d.created_at).toLocaleString()}</span>
            </div>
            <div><b>Étudiant:</b> {d.user ? `${d.user.name} (${d.user.email})` : '—'}</div>
            <div><b>Filière:</b> {d.filiere} | <b>Niveau:</b> {d.niveau_etude}</div>
            <div><b>Matière:</b> {d.matiere || '-'}</div>
            <div><b>Enseignant:</b> {d.enseignant ? `${d.enseignant.name} (${d.enseignant.email})` : '-'}</div>
            <div><b>Coordonnées enseignant:</b> {d.enseignant_coordonnees || '-'}</div>
            <div><b>Motif:</b> {d.motif || '-'}</div>
            <div><b>Justification:</b> {d.justification_text || '-'}</div>
            {d.justification_path && <div><b>Fichier:</b> {d.justification_path}</div>}
            <div><b>Statut:</b> {d.status}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
