import React from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Enseignant() {
  const navigate = useNavigate()
  return (
    <div style={{ maxWidth: 1000, margin:'24px auto', fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}>
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:16 }}>
        <h2 style={{ margin:0, fontSize:28 }}>Accueil Enseignant</h2>
        <span style={{ color:'#6b7280' }}>Espace de suivi des demandes</span>
      </div>

      <div style={{ display:'grid', gap:16, gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))' }}>
        <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, boxShadow:'0 1px 2px rgba(0,0,0,0.04)', background:'#fff' }}>
          <div style={{ fontWeight:600, marginBottom:6 }}>Demandes reçues</div>
          <div style={{ color:'#6b7280', marginBottom:12 }}>Consultez les demandes qui vous ont été transmises par la scolarité.</div>
          <div style={{ display:'flex', gap:10 }}>
            <button onClick={()=>navigate('/enseignant/demandes')} style={{ padding:'10px 14px', borderRadius:10, background:'#111827', color:'#fff', border:'none' }}>Ouvrir</button>
            
          </div>
        </div>
        <div style={{ border:'1px solid #e5e7eb', borderRadius:12, padding:16, boxShadow:'0 1px 2px rgba(0,0,0,0.04)', background:'#fff' }}>
          <div style={{ fontWeight:600, marginBottom:6 }}>Notes des étudiants</div>
          <div style={{ color:'#6b7280', marginBottom:12 }}>Consultez et modifiez les notes de votre matière.</div>
          <div style={{ display:'flex', gap:10 }}>
            <button onClick={()=>navigate('/enseignant/notes')} style={{ padding:'10px 14px', borderRadius:10, background:'#111827', color:'#fff', border:'none' }}>Ouvrir</button>
          </div>
        </div>
      </div>
    </div>
  )
}
