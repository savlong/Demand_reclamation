import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Etudiant from './pages/Etudiant.jsx'
import Scolarite from './pages/Scolarite.jsx'
import Directeur from './pages/Directeur.jsx'
import Enseignant from './pages/Enseignant.jsx'
import DemandeForm from './pages/DemandeForm.jsx'
import MesDemandes from './pages/MesDemandes.jsx'
import DemandesScolarite from './pages/DemandesScolarite.jsx'
import DemandDetail from './pages/DemandDetail.jsx'
import DemandReply from './pages/DemandReply.jsx'
import NotesScolarite from './pages/NotesScolarite.jsx'
import DemandesEnseignant from './pages/DemandesEnseignant.jsx'
import TeacherReply from './pages/TeacherReply.jsx'
import ReponsesEnseignants from './pages/ReponsesEnseignants.jsx'
import ReponsesDirecteur from './pages/ReponsesDirecteur.jsx'
import DemandesDirecteur from './pages/DemandesDirecteur.jsx'
import ReponsesEnseignantsDirecteur from './pages/ReponsesEnseignantsDirecteur.jsx'
import DirectorReply from './pages/DirectorReply.jsx'
import NotesDirecteur from './pages/NotesDirecteur.jsx'
import NotesEnseignant from './pages/NotesEnseignant.jsx'
import NotesEtudiant from './pages/NotesEtudiant.jsx'
import RequireAuth from './auth/RequireAuth.jsx'
import RoleRoute from './auth/RoleRoute.jsx'
import { useAuth } from './auth/AuthContext.jsx'

export default function App() {
  const { user, logout } = useAuth()

  return (
    <div style={{fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif', padding: 24}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 24}}>
        <h1 style={{margin:0}}>Demand Reclamation</h1>
        <nav style={{display:'flex', gap:12, alignItems:'center'}}>
          {!user && <Link to="/login">Connexion</Link>}
          {!user && <Link to="/register">Inscription étudiant</Link>}
          {user && <span>Bonjour, <b>{user.name}</b> (<i>{user.role}</i>)</span>}
          {user && <button onClick={logout} style={{ padding:'6px 10px', borderRadius:6, border:'1px solid #ddd', background:'#f8fafc' }}>Se déconnecter</button>}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/etudiant" element={
          <RequireAuth><RoleRoute allow={["etudiant"]}><Etudiant /></RoleRoute></RequireAuth>
        } />
        <Route path="/etudiant/demande" element={
          <RequireAuth><RoleRoute allow={["etudiant"]}><DemandeForm /></RoleRoute></RequireAuth>
        } />
        <Route path="/etudiant/demandes" element={
          <RequireAuth><RoleRoute allow={["etudiant"]}><MesDemandes /></RoleRoute></RequireAuth>
        } />
        <Route path="/etudiant/notes" element={
          <RequireAuth><RoleRoute allow={["etudiant"]}><NotesEtudiant /></RoleRoute></RequireAuth>
        } />
        <Route path="/etudiant/demandes/:id" element={
          <RequireAuth><RoleRoute allow={["etudiant"]}><DemandDetail /></RoleRoute></RequireAuth>
        } />
        <Route path="/scolarite" element={
          <RequireAuth><RoleRoute allow={["scolarite"]}><Scolarite /></RoleRoute></RequireAuth>
        } />
        <Route path="/scolarite/demandes" element={
          <RequireAuth><RoleRoute allow={["scolarite"]}><DemandesScolarite /></RoleRoute></RequireAuth>
        } />
        <Route path="/scolarite/demandes/:id" element={
          <RequireAuth><RoleRoute allow={["scolarite"]}><DemandDetail /></RoleRoute></RequireAuth>
        } />
        <Route path="/scolarite/demandes/:id/reply" element={
          <RequireAuth><RoleRoute allow={["scolarite"]}><DemandReply /></RoleRoute></RequireAuth>
        } />
        <Route path="/scolarite/notes" element={
          <RequireAuth><RoleRoute allow={["scolarite"]}><NotesScolarite /></RoleRoute></RequireAuth>
        } />
        <Route path="/scolarite/reponses-enseignants" element={
          <RequireAuth><RoleRoute allow={["scolarite"]}><ReponsesEnseignants /></RoleRoute></RequireAuth>
        } />
        <Route path="/scolarite/reponses-directeur" element={
          <RequireAuth><RoleRoute allow={["scolarite"]}><ReponsesDirecteur /></RoleRoute></RequireAuth>
        } />
        <Route path="/directeur" element={
          <RequireAuth><RoleRoute allow={["directeur"]}><Directeur /></RoleRoute></RequireAuth>
        } />
        <Route path="/directeur/reponses-enseignants" element={
          <RequireAuth><RoleRoute allow={["directeur"]}><ReponsesEnseignantsDirecteur /></RoleRoute></RequireAuth>
        } />
        <Route path="/directeur/demandes" element={
          <RequireAuth><RoleRoute allow={["directeur"]}><DemandesDirecteur /></RoleRoute></RequireAuth>
        } />
        <Route path="/directeur/notes" element={
          <RequireAuth><RoleRoute allow={["directeur"]}><NotesDirecteur /></RoleRoute></RequireAuth>
        } />
        <Route path="/directeur/demandes/:id" element={
          <RequireAuth><RoleRoute allow={["directeur"]}><DemandDetail /></RoleRoute></RequireAuth>
        } />
        <Route path="/directeur/demandes/:id/reply" element={
          <RequireAuth><RoleRoute allow={["directeur"]}><DirectorReply /></RoleRoute></RequireAuth>
        } />
        <Route path="/enseignant" element={
          <RequireAuth><RoleRoute allow={["enseignant"]}><Enseignant /></RoleRoute></RequireAuth>
        } />
        <Route path="/enseignant/demandes" element={
          <RequireAuth><RoleRoute allow={["enseignant"]}><DemandesEnseignant /></RoleRoute></RequireAuth>
        } />
        <Route path="/enseignant/notes" element={
          <RequireAuth><RoleRoute allow={["enseignant"]}><NotesEnseignant /></RoleRoute></RequireAuth>
        } />
        <Route path="/enseignant/demandes/:id" element={
          <RequireAuth><RoleRoute allow={["enseignant"]}><DemandDetail /></RoleRoute></RequireAuth>
        } />
        <Route path="/enseignant/demandes/:id/reply" element={
          <RequireAuth><RoleRoute allow={["enseignant"]}><TeacherReply /></RoleRoute></RequireAuth>
        } />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  )
}
