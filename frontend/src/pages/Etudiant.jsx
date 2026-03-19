import React from 'react'
import { Link } from 'react-router-dom'

export default function Etudiant() {
  return (
    <div style={{ maxWidth: 1000, margin:'24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:16 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Accueil Étudiant</h2>
        <span style={{ color:'#6b7280' }}>Bienvenue sur votre espace</span>
      </div>

      <div style={{ display:'grid', gap:16, gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))' }}>
        <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, boxShadow:'0 1px 2px rgba(0,0,0,0.04)', background:'#fff' }}>
          <div style={{ fontWeight:600, marginBottom:6 }}>Rédiger une demande</div>
          <div style={{ color:'#6b7280', marginBottom:12 }}>Soumettez une nouvelle demande à la scolarité.</div>
          <Link to="/etudiant/demande" style={{ display:'inline-block', padding:'10px 14px', borderRadius:10, background:'#111827', color:'#fff', textDecoration:'none' }}>Commencer</Link>
        </div>

        <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, boxShadow:'0 1px 2px rgba(0,0,0,0.04)', background:'#fff' }}>
          <div style={{ fontWeight:600, marginBottom:6 }}>Mes demandes</div>
          <div style={{ color:'#6b7280', marginBottom:12 }}>Consultez le suivi et les réponses de la scolarité.</div>
          <Link to="/etudiant/demandes" style={{ display:'inline-block', padding:'10px 14px', borderRadius:10, border:'1px solid #e5e7eb', color:'#111827', textDecoration:'none', background:'#f9fafb' }}>Voir la liste</Link>
        </div>

        <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, boxShadow:'0 1px 2px rgba(0,0,0,0.04)', background:'#fff' }}>
          <div style={{ fontWeight:600, marginBottom:6 }}>Mes notes</div>
          <div style={{ color:'#6b7280', marginBottom:12 }}>Consultez vos notes enregistrées par la scolarité.</div>
          <Link to="/etudiant/notes" style={{ display:'inline-block', padding:'10px 14px', borderRadius:10, border:'1px solid #e5e7eb', color:'#111827', textDecoration:'none', background:'#f9fafb' }}>Voir mes notes</Link>
        </div>
      </div>
    </div>
  )
}
