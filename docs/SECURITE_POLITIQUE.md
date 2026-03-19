# Politique de sécurité de la plateforme

## 1. Objectifs
Garantir la confidentialité, l'intégrité et la disponibilité des données et services de la plateforme, en conformité avec les bonnes pratiques et la législation en vigueur.

## 2. Gouvernance et responsabilités
- **Propriétaire de l'application**: définit les exigences de sécurité et de conformité.
- **Équipe technique**: met en œuvre les contrôles, surveille et corrige les incidents.
- **Utilisateurs**: respectent les politiques d'usage et de protection des accès.

## 3. Contrôles d'accès et authentification
- Authentification par sessions HTTP (cookies), expiration de session et invalidation à la déconnexion.
- Autorisation par rôles: `scolarite`, `directeur`, `enseignant`, `etudiant` via middlewares et contrôles applicatifs.
- Principe du moindre privilège: chaque rôle ne peut accéder qu'aux ressources nécessaires.

## 4. Protection des données
- Données en transit via HTTPS (TLS) obligatoire en production.
- Données au repos: base de données sécurisée (pare-feu, accès restreints), sauvegardes régulières.
- Pièces jointes stockées sur le `disk public` via Laravel Storage, lien symbolique `storage:link`; accès via routes `storage/`.
- Journalisation des accès et actions sensibles (logs applicatifs, accès système).

## 5. Validation des entrées & sécurité applicative
- Validation stricte au backend (tailles, formats, types, contraintes business).
- Contrôles CSRF natifs Laravel (si formulaires Blade) ou alignement CORS pour SPA.
- Protection contre injections SQL (Eloquent paramétré), XSS (échappement), LFI/RFI (pas d'inclusion dynamique non maîtrisée).
- Limitation de la taille des uploads (ex: 5 Mo) et filtrage du type MIME.

## 6. Gestion des identifiants et secrets
- Fichier `.env` non versionné; rotation régulière des secrets (DB, APP_KEY).
- Accès DB limités par IP et principe du moindre privilège (utilisateur DB dédié).

## 7. Disponibilité et résilience
- Sauvegardes planifiées (DB et pièces jointes) et tests de restauration.
- Surveillance (healthcheck `/api/health`, métriques serveurs, alertes logs).
- Scalabilité horizontale possible: Nginx + PHP-FPM scalés, DB managée.

## 8. Cycle de vie de développement sécurisé (SSDLC)
- Revue de code systématique (4 yeux) pour changements sensibles.
- Tests automatiques (unitaires/intégration) pour les parcours critiques.
- CI/CD avec scans de vulnérabilités (optionnel: Snyk, Dependabot).

## 9. Conformité et confidentialité
- Minimisation des données (stockage de l'INE et des seules informations nécessaires).
- Droits des personnes (accès, rectification, suppression) selon le contexte réglementaire.

## 10. Réponse aux incidents
- Processus d'escalade défini (détection -> analyse -> confinement -> remédiation -> post-mortem).
- Journalisation et conservation des preuves (logs horodatés).

## 11. Bonnes pratiques opérationnelles
- Mises à jour régulières (frameworks, dépendances système).
- Durcissement Nginx/PHP-FPM (en-têtes de sécurité, désactivation modules inutiles).
- Least privilege sur le système (utilisateurs de service, permissions répertoires).
