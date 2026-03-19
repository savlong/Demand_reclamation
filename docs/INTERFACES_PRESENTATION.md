# Présentation des principales interfaces

Ce document décrit les écrans majeurs de l'application et leurs fonctionnalités clés.

## 1. Accueil Scolarité (`/scolarite`)
- **Liste des demandes**: tableau avec filtres (nom, objet, filière, date, statut, INE).
- **Statut par demande**: badge dynamique (scolarité, chez directeur, chez enseignant, en attente d'instruction du directeur, traitée par directeur, traitée par scolarité).
- **Navigation**: accès aux notes (`/scolarite/notes`) et aux réponses du directeur.

## 2. Notes Scolarité (`/scolarite/notes`)
- **Tableau des notes**: recherche par étudiant, matière, INE.
- **CRUD**: ajout, modification, suppression (selon règles en place).
- **Sélecteur d'étudiants**: liste fournie par `/api/students`.

## 3. Accueil Directeur (`/directeur`)
- **Cartes de navigation**: demandes reçues, notes, réponses enseignants.

## 4. Demandes Directeur (`/directeur/demandes`)
- **Liste filtrable**: nom, objet, filière, date, INE.
- **Assignation à un enseignant**: sélection d'un enseignant filtré par la matière de la demande.
- **Statut**: badge (chez directeur, traitement chez l'enseignant, répondu par enseignant, chez la scolarité, demande traitée).

## 5. Réponses enseignants (Directeur) (`/directeur/reponses-enseignants`)
- **Vue des réponses**: filtrage par nom, objet, filière, date, INE.
- **Actions**: consultation détaillée, réponse du directeur à la scolarité.

## 6. Notes Directeur (`/directeur/notes`)
- **Tableau**: filtrage par étudiant, matière, INE.

## 7. Accueil Enseignant (`/enseignant`)
- **Cartes de navigation**: demandes reçues, notes par matière.

## 8. Demandes Enseignant (`/enseignant/demandes`)
- **Liste filtrable**: nom, objet, filière, date, statut, INE.
- **Statut**: badge (demande traitée / en attente de traitement selon réponse enseignant).
- **Actions**: consultation et réponse.

## 9. Notes Enseignant (`/enseignant/notes`)
- **Tableau**: notes de la matière de l'enseignant, filtrage par étudiant et INE, édition inline de la note.

## 10. Accueil Étudiant (`/etudiant`)
- **Cartes de navigation**: rédiger une demande, mes demandes, mes notes.

## 11. Mes demandes (`/etudiant/demandes`)
- **Liste**: objet, filière, niveau, statut, date.
- **Statut**: badge dynamique (traitement scolarité → directeur → enseignant → attente scolarité → traitée).
- **Action**: consulter la demande.

## 12. Mes notes (`/etudiant/notes`)
- **Tableau**: filtre par matière, visualisation des notes.

## 13. Détails d'une demande (`/scolarite|/directeur|/enseignant|/etudiant/demandes/:id`)
- **Contenu**: informations de la demande, pièces jointes, réponses selon rôle.
- **Téléchargement des pièces jointes**: liens disponibles lorsqu'une pièce jointe existe.

## 14. Inscription / Connexion
- **Inscription étudiant**: champs `name`, `email`, `password`, `password_confirmation`, `ine`.
- **Inscription enseignant**: champs `name`, `email`, `password`, `password_confirmation`, `matiere`.
- **Connexion**: email + mot de passe.
