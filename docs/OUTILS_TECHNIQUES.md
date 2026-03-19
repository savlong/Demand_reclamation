# Outils techniques utilisés

## 1. Backend
- **Framework**: Laravel (PHP 8+)
- **ORM**: Eloquent
- **Auth**: Sessions HTTP (cookies), middlewares `auth`, `role:*`
- **Validation**: `Illuminate\Validation`
- **Stockage fichiers**: `Storage` (disk `public`), `php artisan storage:link`
- **Migrations/Seeds**: `artisan migrate`, `artisan db:seed`
- **Tests (optionnel)**: PHPUnit

## 2. Frontend
- **Framework**: React (Vite)
- **Routing**: React Router DOM
- **HTTP**: axios (instance `frontend/src/api.js`)
- **État**: Hooks (`useState`, `useEffect`, `useMemo`), `AuthContext`
- **UI**: styles inline simples (CSS-in-JS minimal)

## 3. Base de données
- **SGBD**: MySQL/MariaDB ou PostgreSQL
- **Modélisation**:
  - `users` (rôles, `matiere`, `ine`)
  - `demands` (cycle de vie: dates/flags, pièces jointes)
  - `notes` (`user_id`, `matiere`, `valeur`)

## 4. Serveur Web & Déploiement
- **Serveur**: Nginx (proxy vers PHP-FPM, statiques React)
- **PHP-FPM**: Exécution Laravel
- **Node.js**: build Vite

## 5. Outils développeur
- **Gestion de versions**: Git
- **Qualité**: `phpcs`/`larastan` (optionnel), ESLint (optionnel)
- **Observabilité**: logs Laravel (`storage/logs/laravel.log`), logs Nginx

## 6. Scripts/Commandes clés
```bash
# Backend
composer install
php artisan migrate --force
php artisan storage:link
php artisan config:cache && php artisan route:cache && php artisan view:cache

# Frontend
npm ci
npm run dev
npm run build
```
