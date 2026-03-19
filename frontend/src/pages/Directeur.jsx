import React from 'react'
import { Link } from 'react-router-dom'

export default function Directeur() {
  return (
    <div style={{ maxWidth: 1000, margin:'24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:16 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Accueil Directeur</h2>
        <span style={{ color:'#6b7280' }}>Espace de suivi et de validation</span>
      </div>

      <div style={{ display:'grid', gap:16, gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))' }}>
        <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, boxShadow:'0 1px 2px rgba(0,0,0,0.04)', background:'#fff' }}>
          <div style={{ fontWeight:600, marginBottom:6 }}>Demandes reçues</div>
          <div style={{ color:'#6b7280', marginBottom:12 }}>Consultez les demandes envoyées par la scolarité.</div>
          <Link to="/directeur/demandes" style={{ display:'inline-block', padding:'10px 14px', borderRadius:10, background:'#111827', color:'#fff', textDecoration:'none' }}>Voir les demandes</Link>
        </div>
        <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, boxShadow:'0 1px 2px rgba(0,0,0,0.04)', background:'#fff' }}>
          <div style={{ fontWeight:600, marginBottom:6 }}>Réponses des enseignants</div>
          <div style={{ color:'#6b7280', marginBottom:12 }}>Consultez les réponses envoyées par les enseignants.</div>
          <Link to="/directeur/reponses-enseignants" style={{ display:'inline-block', padding:'10px 14px', borderRadius:10, background:'#111827', color:'#fff', textDecoration:'none' }}>Voir les réponses</Link>
        </div>
        <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, boxShadow:'0 1px 2px rgba(0,0,0,0.04)', background:'#fff' }}>
          <div style={{ fontWeight:600, marginBottom:6 }}>Notes des étudiants</div>
          <div style={{ color:'#6b7280', marginBottom:12 }}>Voir les notes enregistrées par la scolarité.</div>
          <Link to="/directeur/notes" style={{ display:'inline-block', padding:'10px 14px', borderRadius:10, background:'#111827', color:'#fff', textDecoration:'none' }}>Voir les notes</Link>
        </div>
      </div>
    </div>
  )
}
