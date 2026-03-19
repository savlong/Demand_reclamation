# Document de conception

## 1. Contexte et objectifs
Ce document décrit la structure statique (composants, modules, modèles de données) et la structure de déploiement de l'application Demand_reclamation. L'application gère des demandes et des notes avec des rôles multiples (scolarité, directeur, enseignant, étudiant) sur un backend Laravel et un frontend React.

## 2. Vue d'ensemble de l'architecture
- Backend: Laravel (API REST, session-based auth, Eloquent ORM)
- Frontend: React (Vite), axios pour appels API, React Router
- Base de données: MySQL/MariaDB ou PostgreSQL (via Eloquent)
- Stockage: disque local public pour pièces jointes (Storage Laravel, `public` disk)

```mermaid
flowchart LR
  A[Client Web (React)] -- axios / session --> B[(Laravel API)]
  B -- Eloquent --> C[(Base de données)]
  B -- Storage::disk('public') --> D[(Système de fichiers /storage/app/public)]
```

## 3. Structure statique (projets et dossiers)

### 3.1 Backend (Laravel)
- `app/Models/`:
  - `User.php`: rôles (`role`), enseignants avec `matiere`, étudiants avec `ine`, relation `notes()`
  - `Note.php`: `user_id`, `matiere`, `valeur`, relation `user()`
  - `Demand.php` (présumé): attributs de flux: `sent_to_director_at`, `assigned_at`, `assigned_by`, `teacher_reply_text`, `director_reply_text`, `replied_at`, `status`, etc.
- `app/Http/Controllers/`:
  - `Auth/LoginController.php`, `Auth/RegisterController.php`: login, inscription étudiant/enseignant
  - `DemandController.php`: endpoints de gestion du flux des demandes (création, affichage, assignations, réponses)
  - `NoteController.php`: endpoints de gestion des notes (scolarité/directeur/enseignant/étudiant)
- `database/migrations/`:
  - Création des tables `users`, `demands`, `notes`
  - Ajouts de colonnes (ex: `ine` sur `users`, colonnes pièces jointes sur `demands`)
- `routes/api.php`:
  - Routes d'authentification (login/logout/register)
  - Routes métier: `/demandes`, `/notes`, etc. protégées par middlewares `auth`, `role:*`
- `config/filesystems.php`:
  - `public` disk pour servir les pièces jointes

### 3.2 Frontend (React)
- `frontend/src/pages/`:
  - Pages par rôle: `Scolarite.jsx`, `Directeur.jsx`, `Enseignant.jsx`, `Etudiant.jsx`
  - Détails et formulaires: `DemandDetail.jsx`, `DemandReply.jsx`, `TeacherReply.jsx`, `DirectorReply.jsx`
  - Inscription/connexion: `Register.jsx`, `Login.jsx`
  - Notes: `NotesScolarite.jsx`, `NotesDirecteur.jsx`, `NotesEnseignant.jsx`, `NotesEtudiant.jsx`
  - Listes de demandes: `DemandesDirecteur.jsx`, `DemandesEnseignant.jsx`, `MesDemandes.jsx`, `ReponsesEnseignantsDirecteur.jsx`
- `frontend/src/auth/AuthContext.jsx`: gestion session utilisateur (me/login/logout/register)
- `frontend/src/api.js`: instance axios (baseURL, withCredentials)
- `frontend/src/App.jsx`: routing

```mermaid
flowchart TB
  subgraph Frontend (React)
    APP[App.jsx - Router]
    P1[Scolarite.jsx]
    P2[Directeur.jsx]
    P3[Enseignant.jsx]
    P4[Etudiant.jsx]
    D1[DemandesDirecteur.jsx]
    D2[DemandesEnseignant.jsx]
    D3[MesDemandes.jsx]
    N1[NotesScolarite.jsx]
    N2[NotesDirecteur.jsx]
    N3[NotesEnseignant.jsx]
    N4[NotesEtudiant.jsx]
  end
  APP --> P1 & P2 & P3 & P4
  P2 --> D1
  P3 --> D2
  P4 --> D3
  P1 --> N1
  P2 --> N2
  P3 --> N3
  P4 --> N4
```

## 4. Modèle de données

### 4.1 Utilisateurs (`users`)
- Champs clés: `id`, `name`, `email`, `password`, `role` in {`scolarite`,`directeur`,`enseignant`,`etudiant`}
- Spécifiques:
  - Enseignant: `matiere`
  - Étudiant: `ine`

### 4.2 Demandes (`demands`)
- Champs principaux: `user_id`, `filiere`, `objet`, `motif`, `niveau_etude`, `matiere`, `enseignant_id`
- Flux statut:
  - `sent_to_director_at`, `assigned_at`, `assigned_by` {'scolarite','directeur'}
  - `teacher_reply_text`, `teacher_reply_path`, `teacher_replied_at`
  - `director_reply_text`, `director_reply_path`, `director_replied_at`
  - `reply_text` (scolarité → étudiant), `scolarite_reply_path`, `replied_at`, `status` {'en_attente','repondu'}

### 4.3 Notes (`notes`)
- Champs: `user_id`, `matiere`, `valeur (decimal 5,2)`
- Relations: `note.belongsTo(user)`, `user.hasMany(notes)`

## 5. Endpoints (extraits)
- Auth:
  - `POST /api/login`, `POST /api/logout`
  - `POST /api/register/etudiant` (avec `ine`), `POST /api/register/enseignant` (avec `matiere`)
  - `GET /api/me`
- Demandes:
  - Étudiant: `GET /api/demandes`, `POST /api/demandes`, `GET /api/demandes/{id}`
  - Scolarité: `GET /api/demandes/all`, `POST /api/demandes/{id}/reply`, `POST /api/demandes/{id}/send-to-director`, `DELETE /api/demandes/{id}`
  - Directeur: `GET /api/demandes/director/received`, `POST /api/demandes/{id}/director-assign`, `POST /api/demandes/{id}/director-reply`
  - Enseignant: `GET /api/demandes/assigned/me`, `POST /api/demandes/{id}/teacher-reply`
- Enseignants: `GET /api/enseignants?matiere=...`
- Notes:
  - Scolarité: `GET/POST/PUT /api/notes`, `GET /api/students`
  - Directeur: `GET /api/notes/director`
  - Enseignant: `GET /api/notes/teacher`, `PUT /api/notes/{id}/teacher`
  - Étudiant: `GET /api/notes/me`

## 6. Sécurité & rôles
- Authentification par session (cookies) côté API Laravel.
- Autorisation par middleware `role:*` et contrôles additionnels dans les contrôleurs (vérification propriétaire, rôle, affectation de la demande, etc.).
- Téléversements: validation taille/type, stockage `public` et distribution via `/storage/...`.

## 7. Conception du déploiement

### 7.1 Vue de déploiement
```mermaid
deploymentDiagram
    node Browser
    node "Frontend (Static files)" as FE
    node "Laravel (PHP-FPM)" as BE
    node Nginx
    node DB
    node "Storage public" as ST

    Browser --> Nginx
    Nginx --> FE : / (React build)
    Nginx --> BE : /api/* (fastcgi_pass)
    BE --> DB
    BE --> ST
```

### 7.2 Environnements
- Dev:
  - Frontend: Vite dev server (`npm run dev`) sur `http://127.0.0.1:5173`
  - Backend: Laravel artisan (`php artisan serve`) ou Nginx local + PHP-FPM, DB locale
- Prod:
  - Build frontend statique (Vite) servi par Nginx (`/usr/share/nginx/html` ou dossier build dédié)
  - API Laravel derrière Nginx (reverse proxy) vers PHP-FPM
  - Base de données managée (MySQL/PostgreSQL)
  - Stockage public exposé via `php artisan storage:link`

### 7.3 Variables d’environnement (exemples)
- Backend (`.env`):
  - `APP_ENV`, `APP_KEY`, `APP_URL`
  - `DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`
  - `SESSION_DRIVER`, `CACHE_DRIVER`, `FILESYSTEM_DISK=public`
- Frontend (selon besoin):
  - `VITE_API_BASE_URL` (utilisé dans `frontend/src/api.js`)

### 7.4 Étapes de déploiement (production)
- Backend Laravel:
  - `composer install --no-dev --optimize-autoloader`
  - `php artisan key:generate` (si nécessaire)
  - `php artisan migrate --force`
  - `php artisan storage:link`
  - `php artisan config:cache && php artisan route:cache && php artisan view:cache`
- Frontend React:
  - `npm ci`
  - `npm run build` → artefacts statiques (dist/)
  - Servir `dist/` via Nginx
- Nginx (exemple minimal): reverse proxy `/api` vers PHP-FPM, et servir les fichiers statiques du frontend.

### 7.5 Observabilité & logs
- Logs Laravel: `storage/logs/laravel.log`
- Logs Nginx: `access.log`, `error.log`
- Monitoring: healthcheck `GET /api/health`

## 8. Risques & décisions clés
- Sécurité fichiers uploadés (taille, types) et exposition publique → contrôle par validation et répertoires dédiés
- Rôles et autorisations strictes au backend (ne pas dépendre du frontend)
- Cohérence des champs de flux de demandes (dates/flags)
- INE obligatoire pour étudiants, `matiere` obligatoire pour enseignants

## 9. Évolutions possibles
- CI/CD (GitHub Actions/GitLab CI) pour build, tests et déploiement
- Conteneurisation (Docker) : services `nginx`, `php-fpm`, `db`, `node` pour build
- Recherche plein texte (Meilisearch/Scout) pour filtrages avancés
- Export PDF des demandes/notes, notifications email
