# Workflow Détaillé - Demande de Réclamation Étudiant

## 📱 Parcours Complet de l'Étudiant

---

## ÉTAPE 1 : Accès à l'Application

### 1.1 Ouverture de l'application
- L'étudiant ouvre son navigateur web
- Il accède à l'URL : **http://127.0.0.1:5173** (ou l'URL de production)
- L'application le redirige automatiquement vers la page de connexion : **/login**

### 1.2 Page de connexion
L'étudiant arrive sur une page avec :
- Un titre "Connexion"
- Un formulaire contenant :
  - **Champ Email** : pour saisir son adresse email universitaire
  - **Champ Mot de passe** : pour saisir son mot de passe
  - **Case à cocher** : "Se souvenir de moi" (optionnel)
  - **Bouton** : "Se connecter"
- Un lien en bas : "Créer un compte étudiant" (pour les nouveaux utilisateurs)

```
┌─────────────────────────────────────┐
│          CONNEXION                  │
├─────────────────────────────────────┤
│  Email                              │
│  [_____________________________]    │
│                                     │
│  Mot de passe                       │
│  [_____________________________]    │
│                                     │
│  ☐ Se souvenir de moi              │
│                                     │
│  [    Se connecter    ]            │
│                                     │
│  Créer un compte étudiant          │
└─────────────────────────────────────┘
```

---

## ÉTAPE 2 : Connexion

### 2.1 Saisie des identifiants
L'étudiant remplit le formulaire :
- **Email** : exemple `etudiant@example.com`
- **Mot de passe** : son mot de passe personnel

### 2.2 Validation
- L'étudiant clique sur le bouton **"Se connecter"**
- Le système envoie une requête à l'API : `POST /api/login`
- Le backend vérifie les identifiants dans la base de données

### 2.3 Résultats possibles

**✅ Connexion réussie :**
- Le système crée une session pour l'étudiant
- Un cookie de session est enregistré dans le navigateur
- L'étudiant est automatiquement redirigé vers : **/etudiant** (page d'accueil étudiant)

**❌ Connexion échouée :**
- Un message d'erreur s'affiche : "Erreur de connexion" ou "Email/mot de passe incorrect"
- L'étudiant reste sur la page de connexion
- Il peut réessayer avec les bons identifiants

---

## ÉTAPE 3 : Page d'Accueil Étudiant

### 3.1 Arrivée sur le tableau de bord
Après connexion réussie, l'étudiant voit :

```
┌────────────────────────────────────────────────────────┐
│  Demand Reclamation          Bonjour, Jean Dupont     │
│                              (etudiant) [Se déconnecter]│
├────────────────────────────────────────────────────────┤
│                                                         │
│  Accueil Étudiant                                      │
│  Bienvenue sur votre espace                            │
│                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐│
│  │ Rédiger une  │  │ Mes demandes │  │  Mes notes   ││
│  │   demande    │  │              │  │              ││
│  │              │  │ Consultez le │  │ Consultez vos││
│  │ Soumettez    │  │ suivi et les │  │ notes        ││
│  │ une nouvelle │  │ réponses     │  │ enregistrées ││
│  │ demande      │  │              │  │              ││
│  │              │  │              │  │              ││
│  │ [Commencer]  │  │[Voir la liste]│ │[Voir mes notes]│
│  └──────────────┘  └──────────────┘  └──────────────┘│
└────────────────────────────────────────────────────────┘
```

### 3.2 Options disponibles
L'étudiant a accès à 3 fonctionnalités principales :

1. **Rédiger une demande** - Pour créer une nouvelle réclamation
2. **Mes demandes** - Pour consulter l'historique et les réponses
3. **Mes notes** - Pour voir ses notes académiques

---

## ÉTAPE 4 : Création d'une Demande de Réclamation

### 4.1 Accès au formulaire
- L'étudiant clique sur le bouton **"Commencer"** dans la carte "Rédiger une demande"
- Il est redirigé vers : **/etudiant/demande**
- La page du formulaire de demande s'affiche

### 4.2 Formulaire de demande
L'étudiant voit un formulaire avec les champs suivants :

```
┌─────────────────────────────────────────────────────┐
│  Rédiger une demande                    [Retour]    │
├─────────────────────────────────────────────────────┤
│                                                      │
│  Filière *                                          │
│  [▼ Sélectionner ──────────────────]               │
│     Options : MIAGE, CCA, ADB, ABF, MID            │
│                                                      │
│  Objet de la demande *                             │
│  [_____________________________________]            │
│                                                      │
│  Motif                                              │
│  [_____________________________________]            │
│  [_____________________________________]            │
│  [_____________________________________]            │
│  [_____________________________________]            │
│                                                      │
│  Niveau d'étude *                                   │
│  [_____________________________________]            │
│                                                      │
│  Matière                                            │
│  [_____________________________________]            │
│                                                      │
│  Nom de l'enseignant                               │
│  [▼ Sélectionner ──────────────────]               │
│                                                      │
│  Coordonnées de l'enseignant                       │
│  [_____________________________________]            │
│                                                      │
│  Justification (texte)                             │
│  [_____________________________________]            │
│  [_____________________________________]            │
│  [_____________________________________]            │
│  [_____________________________________]            │
│  [_____________________________________]            │
│                                                      │
│  Documents justificatifs (upload)                  │
│  [Choisir un fichier]                              │
│                                                      │
│                              [    Envoyer    ]     │
└─────────────────────────────────────────────────────┘
```

### 4.3 Description détaillée des champs

#### **1. Filière*** (obligatoire)
- **Type** : Menu déroulant
- **Options disponibles** :
  - MIAGE (Méthodes Informatiques Appliquées à la Gestion des Entreprises)
  - CCA (Comptabilité Contrôle Audit)
  - ADB (Administration des Bases de Données)
  - ABF (Administration et Banque Finance)
  - MID (Management et Ingénierie des Données)
- **Exemple** : L'étudiant sélectionne "MIAGE"

#### **2. Objet de la demande*** (obligatoire)
- **Type** : Champ texte libre
- **Description** : Titre court de la réclamation
- **Exemples** :
  - "Réclamation de note - Examen final Mathématiques"
  - "Contestation note TP Programmation"
  - "Demande de révision note projet"
  - "Erreur de saisie note"

#### **3. Motif** (optionnel)
- **Type** : Zone de texte multiligne
- **Description** : Explication détaillée de la raison de la réclamation
- **Exemple** :
  ```
  J'ai obtenu la note de 8/20 à l'examen final de Mathématiques
  du 15 janvier 2024. Après avoir consulté ma copie, j'ai constaté
  que plusieurs réponses correctes n'ont pas été comptabilisées.
  Je souhaite une révision de ma copie.
  ```

#### **4. Niveau d'étude*** (obligatoire)
- **Type** : Champ texte libre
- **Description** : Niveau académique de l'étudiant
- **Exemples** :
  - "L1" (Licence 1)
  - "L2" (Licence 2)
  - "L3" (Licence 3)
  - "M1" (Master 1)
  - "M2" (Master 2)

#### **5. Matière** (optionnel)
- **Type** : Champ texte libre
- **Description** : Matière concernée par la réclamation
- **Exemples** :
  - "Mathématiques"
  - "Programmation Java"
  - "Base de données"
  - "Gestion de projet"
  - "Anglais"

#### **6. Nom de l'enseignant** (optionnel)
- **Type** : Menu déroulant
- **Description** : Liste des enseignants disponibles dans le système
- **Affichage** : Nom et email de l'enseignant
- **Exemple** : "Prof. Martin Dubois (m.dubois@univ.fr)"
- **Note** : La liste est chargée automatiquement depuis la base de données

#### **7. Coordonnées de l'enseignant** (optionnel)
- **Type** : Champ texte libre
- **Description** : Email ou téléphone de l'enseignant si non trouvé dans la liste
- **Exemples** :
  - "prof.martin@univ.fr"
  - "06 12 34 56 78"
  - "Bureau A204"

#### **8. Justification (texte)** (optionnel)
- **Type** : Zone de texte multiligne (5 lignes)
- **Description** : Argumentation détaillée avec preuves
- **Exemple** :
  ```
  Points à vérifier :
  - Question 3 : j'ai fourni la bonne réponse (voir copie page 2)
  - Question 7 : la formule utilisée est correcte selon le cours
  - Question 10 : réponse partiellement juste non comptabilisée
  
  Total attendu : 14/20 au lieu de 8/20
  ```

#### **9. Documents justificatifs (upload)** (optionnel)
- **Type** : Upload de fichier
- **Formats acceptés** : PDF, images (JPG, PNG), documents (DOC, DOCX)
- **Taille maximale** : 5 MB
- **Exemples de documents** :
  - Scan de la copie d'examen
  - Capture d'écran du relevé de notes
  - Email de l'enseignant
  - Certificat médical (si absence justifiée)

---

## ÉTAPE 5 : Remplissage du Formulaire

### 5.1 Exemple concret de remplissage

L'étudiant **Jean Dupont** remplit le formulaire comme suit :

| Champ | Valeur saisie |
|-------|---------------|
| **Filière** | MIAGE |
| **Objet** | Réclamation de note - Examen Mathématiques |
| **Motif** | J'ai obtenu 8/20 mais plusieurs réponses correctes n'ont pas été comptabilisées. Je demande une révision. |
| **Niveau d'étude** | L3 |
| **Matière** | Mathématiques |
| **Enseignant** | Prof. Martin Dubois (m.dubois@univ.fr) |
| **Coordonnées enseignant** | m.dubois@univ.fr |
| **Justification** | Question 3 page 2 : réponse correcte non comptée. Question 7 : formule du cours utilisée. Total attendu : 14/20. |
| **Document** | copie_examen_maths.pdf (2.3 MB) |

### 5.2 Validation des champs
- Les champs marqués d'un astérisque (*) sont **obligatoires**
- Si un champ obligatoire est vide, le navigateur affiche un message : "Veuillez remplir ce champ"
- Le fichier ne doit pas dépasser 5 MB

---

## ÉTAPE 6 : Envoi de la Demande

### 6.1 Soumission
- L'étudiant clique sur le bouton **"Envoyer"**
- Le bouton change d'état : **"Envoi…"** (grisé, non cliquable)
- Le système envoie les données à l'API : `POST /api/demandes`

### 6.2 Traitement backend
Le serveur Laravel :
1. Vérifie que l'étudiant est bien connecté
2. Valide tous les champs (types, tailles, formats)
3. Enregistre le fichier uploadé dans `/storage/app/public/justifications/`
4. Crée une nouvelle entrée dans la table `demands` avec :
   - `user_id` : ID de l'étudiant connecté
   - `status` : "en_attente"
   - `created_at` : Date et heure actuelles
   - Tous les champs du formulaire

### 6.3 Résultats possibles

**✅ Envoi réussi :**
- Un message de succès s'affiche en vert : **"Demande envoyée avec succès."**
- Après 1,2 secondes, l'étudiant est automatiquement redirigé vers **/etudiant** (page d'accueil)
- La demande est maintenant visible par la scolarité

**❌ Envoi échoué :**
- Un message d'erreur s'affiche en rouge : "Erreur lors de l'envoi"
- L'étudiant reste sur le formulaire
- Les données saisies sont conservées
- Il peut corriger et réessayer

---

## ÉTAPE 7 : Consultation des Demandes

### 7.1 Retour à l'accueil
- L'étudiant est de retour sur sa page d'accueil **/etudiant**
- Il peut maintenant consulter sa demande

### 7.2 Accès à la liste des demandes
- L'étudiant clique sur **"Voir la liste"** dans la carte "Mes demandes"
- Il est redirigé vers : **/etudiant/demandes**

### 7.3 Liste des demandes
L'étudiant voit un tableau avec toutes ses demandes :

```
┌──────────────────────────────────────────────────────────────┐
│  Mes Demandes                                    [Retour]    │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ #1 - Réclamation de note - Examen Mathématiques       │ │
│  │ Filière: MIAGE | Matière: Mathématiques               │ │
│  │ Status: 🟡 En attente                                  │ │
│  │ Créée le: 20/01/2024 à 14:30                          │ │
│  │                                    [Voir les détails]  │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ #2 - Demande de révision note projet                  │ │
│  │ Filière: MIAGE | Matière: Programmation               │ │
│  │ Status: ✅ Répondu                                     │ │
│  │ Créée le: 15/01/2024 à 10:15                          │ │
│  │                                    [Voir les détails]  │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
```

### 7.4 Statuts possibles
- **🟡 En attente** : La demande est en cours de traitement par la scolarité
- **✅ Répondu** : La scolarité a répondu à la demande

---

## ÉTAPE 8 : Consultation d'une Demande Spécifique

### 8.1 Accès aux détails
- L'étudiant clique sur **"Voir les détails"** d'une demande
- Il est redirigé vers : **/etudiant/demandes/{id}**

### 8.2 Page de détails - Demande en attente

```
┌─────────────────────────────────────────────────────────┐
│  Détail de la demande #1                    [Retour]    │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  📋 INFORMATIONS GÉNÉRALES                              │
│  ─────────────────────────────────────────────────────  │
│  Objet : Réclamation de note - Examen Mathématiques    │
│  Filière : MIAGE                                        │
│  Niveau : L3                                            │
│  Matière : Mathématiques                                │
│  Status : 🟡 En attente                                 │
│  Créée le : 20/01/2024 à 14:30                         │
│                                                          │
│  📝 MOTIF                                               │
│  ─────────────────────────────────────────────────────  │
│  J'ai obtenu 8/20 mais plusieurs réponses correctes    │
│  n'ont pas été comptabilisées. Je demande une révision.│
│                                                          │
│  📄 JUSTIFICATION                                       │
│  ─────────────────────────────────────────────────────  │
│  Question 3 page 2 : réponse correcte non comptée.     │
│  Question 7 : formule du cours utilisée.                │
│  Total attendu : 14/20.                                 │
│                                                          │
│  📎 DOCUMENT JOINT                                      │
│  ─────────────────────────────────────────────────────  │
│  [📄 copie_examen_maths.pdf] (2.3 MB)                  │
│                                                          │
│  ⏳ STATUT                                              │
│  ─────────────────────────────────────────────────────  │
│  Votre demande est en cours de traitement par la       │
│  scolarité. Vous serez notifié dès qu'une réponse      │
│  sera disponible.                                       │
└─────────────────────────────────────────────────────────┘
```

### 8.3 Page de détails - Demande répondue

```
┌─────────────────────────────────────────────────────────┐
│  Détail de la demande #2                    [Retour]    │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  📋 INFORMATIONS GÉNÉRALES                              │
│  ─────────────────────────────────────────────────────  │
│  Objet : Demande de révision note projet               │
│  Filière : MIAGE                                        │
│  Niveau : L3                                            │
│  Matière : Programmation                                │
│  Status : ✅ Répondu                                    │
│  Créée le : 15/01/2024 à 10:15                         │
│  Répondu le : 18/01/2024 à 16:45                       │
│                                                          │
│  📝 MOTIF                                               │
│  ─────────────────────────────────────────────────────  │
│  Demande de révision de la note du projet final.       │
│                                                          │
│  ✉️ RÉPONSE DE LA SCOLARITÉ                            │
│  ─────────────────────────────────────────────────────  │
│  Bonjour,                                               │
│                                                          │
│  Après vérification avec l'enseignant, votre note a    │
│  été révisée. La nouvelle note est 15/20 au lieu de    │
│  12/20. La correction a été effectuée dans le système. │
│                                                          │
│  Cordialement,                                          │
│  Service Scolarité                                      │
│                                                          │
│  📎 DOCUMENT DE RÉPONSE                                 │
│  ─────────────────────────────────────────────────────  │
│  [📄 nouvelle_note_officielle.pdf] (156 KB)           │
└─────────────────────────────────────────────────────────┘
```

---

## ÉTAPE 9 : Processus de Validation Complet

### 9.1 Vue d'ensemble du processus

Bien que l'étudiant ne voie pas ces étapes, voici le processus complet de validation :

```mermaid
graph TD
    A[Demande créée par l'étudiant] --> B[Status: en_attente]
    B --> C{Scolarité consulte}
    C --> D[Option 1: Répondre directement]
    C --> E[Option 2: Assigner à un enseignant]
    C --> F[Option 3: Envoyer au directeur]
    
    D --> G[Status: repondu]
    G --> H[Étudiant voit la réponse]
    
    E --> I[Enseignant traite]
    I --> J[Enseignant répond à la scolarité]
    J --> D
    
    F --> K[Directeur reçoit]
    K --> L[Directeur assigne à enseignant]
    L --> M[Enseignant vérifie et modifie note]
    M --> N[Enseignant répond au directeur]
    N --> O[Directeur transmet à scolarité]
    O --> D
```

---

## ÉTAPE 9.2 : Scénario Complet avec Directeur

### Phase 1 : Scolarité envoie au Directeur

#### Jour 1 - Réception par la Scolarité
```
┌─────────────────────────────────────────────────────┐
│  SCOLARITÉ - Tableau de bord                        │
├─────────────────────────────────────────────────────┤
│  Nouvelle demande reçue:                            │
│  #1 - Réclamation note Mathématiques                │
│  Étudiant: Jean Dupont (L3 MIAGE)                   │
│  Matière: Mathématiques                             │
│                                                      │
│  Actions disponibles:                               │
│  [Répondre directement]                             │
│  [Assigner à un enseignant]                         │
│  [Envoyer au directeur] ← SÉLECTIONNÉ              │
└─────────────────────────────────────────────────────┘
```

**Action de la Scolarité:**
1. La scolarité examine la demande
2. Constate que c'est un cas complexe nécessitant l'avis du directeur
3. Clique sur **"Envoyer au directeur"**
4. Le système enregistre : `sent_to_director_at = 21/01/2024 09:00`
5. La demande apparaît maintenant dans l'interface du directeur

---

### Phase 2 : Directeur reçoit et analyse

#### Jour 2 - Le Directeur consulte
```
┌─────────────────────────────────────────────────────┐
│  DIRECTEUR - Demandes reçues                        │
├─────────────────────────────────────────────────────┤
│  📨 Nouvelle demande de la scolarité                │
│                                                      │
│  #1 - Réclamation note Mathématiques                │
│  Étudiant: Jean Dupont (L3 MIAGE)                   │
│  Matière: Mathématiques                             │
│  Enseignant concerné: Prof. Martin Dubois           │
│  Reçue le: 21/01/2024 à 09:00                      │
│                                                      │
│  📋 Détails de la réclamation:                      │
│  Note actuelle: 8/20                                │
│  Note attendue: 14/20                               │
│  Justification: Questions non comptabilisées        │
│                                                      │
│  Actions:                                           │
│  [Assigner à un enseignant] ← SÉLECTIONNÉ          │
│  [Répondre directement à la scolarité]             │
└─────────────────────────────────────────────────────┘
```

**Action du Directeur:**
1. Le directeur lit attentivement la demande
2. Décide qu'il faut l'avis de l'enseignant concerné
3. Sélectionne **Prof. Martin Dubois** (enseignant de Mathématiques)
4. Clique sur **"Assigner à un enseignant"**
5. Le système enregistre :
   - `enseignant_id = 5` (ID de Prof. Dubois)
   - `assigned_at = 22/01/2024 10:30`
   - `assigned_by = 'directeur'`

---

### Phase 3 : Enseignant vérifie et modifie la note

#### Jour 3 - L'Enseignant reçoit l'assignation
```
┌─────────────────────────────────────────────────────┐
│  ENSEIGNANT - Demandes assignées                    │
├─────────────────────────────────────────────────────┤
│  📬 Demande assignée par le Directeur               │
│                                                      │
│  #1 - Réclamation note Mathématiques                │
│  Étudiant: Jean Dupont (L3 MIAGE)                   │
│  Assignée le: 22/01/2024 à 10:30                   │
│  Assignée par: Directeur                            │
│                                                      │
│  📝 Détails:                                        │
│  Note actuelle: 8/20                                │
│  Réclamation: Questions 3, 7, 10 non comptées      │
│  Document joint: copie_examen_maths.pdf            │
│                                                      │
│  [Consulter les détails]                           │
└─────────────────────────────────────────────────────┘
```

**Actions de l'Enseignant:**

#### Étape 3.1 : Vérification de la copie
1. L'enseignant télécharge le document `copie_examen_maths.pdf`
2. Il récupère la copie originale de l'étudiant
3. Il vérifie point par point :
   - ✅ Question 3 : Réponse correcte effectivement non comptée (+2 points)
   - ✅ Question 7 : Formule correcte (+3 points)
   - ❌ Question 10 : Réponse incorrecte (0 point)
4. **Nouvelle note calculée : 8 + 2 + 3 = 13/20**

#### Étape 3.2 : Modification de la note dans le système
```
┌─────────────────────────────────────────────────────┐
│  ENSEIGNANT - Gestion des notes                     │
├─────────────────────────────────────────────────────┤
│  Notes de Mathématiques                             │
│                                                      │
│  Étudiant: Jean Dupont                              │
│  Matière: Mathématiques                             │
│  Note actuelle: 8/20                                │
│                                                      │
│  Nouvelle note (après vérification):                │
│  [____13____] / 20                                  │
│                                                      │
│  [Enregistrer la modification]                      │
└─────────────────────────────────────────────────────┘
```

**Action:**
- L'enseignant accède à `/enseignant/notes`
- Trouve la note de Jean Dupont en Mathématiques
- Modifie la valeur de **8/20** à **13/20**
- Clique sur **"Enregistrer"**
- Le système enregistre : `PUT /api/notes/{id}/teacher` avec `valeur: 13`

#### Étape 3.3 : Réponse au Directeur
```
┌─────────────────────────────────────────────────────┐
│  ENSEIGNANT - Répondre à la demande                 │
├─────────────────────────────────────────────────────┤
│  Demande #1 - Jean Dupont                           │
│                                                      │
│  Votre réponse au Directeur:                        │
│  ┌───────────────────────────────────────────────┐ │
│  │ Après vérification de la copie d'examen, j'ai │ │
│  │ constaté que deux questions (3 et 7) étaient  │ │
│  │ correctes mais non comptabilisées lors de la  │ │
│  │ première correction.                           │ │
│  │                                                │ │
│  │ Détails:                                       │ │
│  │ - Question 3: +2 points                       │ │
│  │ - Question 7: +3 points                       │ │
│  │ - Question 10: réponse incorrecte (0 point)   │ │
│  │                                                │ │
│  │ Nouvelle note: 13/20 (au lieu de 8/20)        │ │
│  │ La note a été modifiée dans le système.       │ │
│  │                                                │ │
│  │ Cordialement,                                  │ │
│  │ Prof. Martin Dubois                            │ │
│  └───────────────────────────────────────────────┘ │
│                                                      │
│  Document justificatif (optionnel):                 │
│  [Choisir un fichier] grille_correction.pdf        │
│                                                      │
│  [Envoyer la réponse au Directeur]                 │
└─────────────────────────────────────────────────────┘
```

**Action:**
- L'enseignant rédige sa réponse détaillée
- Joint éventuellement une grille de correction
- Clique sur **"Envoyer la réponse au Directeur"**
- Le système enregistre :
  - `teacher_reply_text = "Après vérification..."`
  - `teacher_reply_path = "grille_correction.pdf"`
  - `teacher_replied_at = 23/01/2024 14:15`
- La réponse est maintenant visible par le directeur

---

### Phase 4 : Directeur transmet à la Scolarité

#### Jour 4 - Le Directeur consulte la réponse de l'enseignant
```
┌─────────────────────────────────────────────────────┐
│  DIRECTEUR - Réponses des enseignants               │
├─────────────────────────────────────────────────────┤
│  ✅ Réponse reçue de Prof. Martin Dubois            │
│                                                      │
│  Demande #1 - Jean Dupont - Mathématiques           │
│  Répondu le: 23/01/2024 à 14:15                    │
│                                                      │
│  📄 Réponse de l'enseignant:                        │
│  ┌───────────────────────────────────────────────┐ │
│  │ Après vérification de la copie d'examen...    │ │
│  │ Nouvelle note: 13/20 (au lieu de 8/20)        │ │
│  │ La note a été modifiée dans le système.       │ │
│  └───────────────────────────────────────────────┘ │
│                                                      │
│  📎 Document joint: grille_correction.pdf           │
│                                                      │
│  [Transmettre à la Scolarité]                      │
└─────────────────────────────────────────────────────┘
```

**Action du Directeur:**
1. Le directeur lit la réponse de l'enseignant
2. Valide que la vérification a été faite correctement
3. Rédige une réponse pour la scolarité
4. Clique sur **"Répondre à la Scolarité"**

```
┌─────────────────────────────────────────────────────┐
│  DIRECTEUR - Répondre à la Scolarité                │
├─────────────────────────────────────────────────────┤
│  Votre réponse à la Scolarité:                      │
│  ┌───────────────────────────────────────────────┐ │
│  │ Suite à la demande de réclamation de          │ │
│  │ Jean Dupont concernant sa note de             │ │
│  │ Mathématiques, j'ai demandé à l'enseignant    │ │
│  │ Prof. Martin Dubois de vérifier la copie.     │ │
│  │                                                │ │
│  │ Résultat de la vérification:                   │ │
│  │ La réclamation est FONDÉE.                     │ │
│  │                                                │ │
│  │ Deux questions correctes n'avaient pas été    │ │
│  │ comptabilisées lors de la première correction.│ │
│  │                                                │ │
│  │ Ancienne note: 8/20                            │ │
│  │ Nouvelle note: 13/20                           │ │
│  │                                                │ │
│  │ La note a été corrigée dans le système par    │ │
│  │ l'enseignant. Vous pouvez informer l'étudiant.│ │
│  │                                                │ │
│  │ Cordialement,                                  │ │
│  │ Le Directeur                                   │ │
│  └───────────────────────────────────────────────┘ │
│                                                      │
│  Documents joints:                                   │
│  [📄 grille_correction.pdf] (de l'enseignant)       │
│                                                      │
│  [Envoyer à la Scolarité]                          │
└─────────────────────────────────────────────────────┘
```

**Action:**
- Le directeur envoie sa réponse
- Le système enregistre :
  - `director_reply_text = "Suite à la demande..."`
  - `director_reply_path = "grille_correction.pdf"`
  - `director_replied_at = 24/01/2024 09:30`
- La réponse est maintenant visible par la scolarité

---

### Phase 5 : Scolarité répond à l'Étudiant

#### Jour 5 - La Scolarité consulte la réponse du Directeur
```
┌─────────────────────────────────────────────────────┐
│  SCOLARITÉ - Réponses du Directeur                  │
├─────────────────────────────────────────────────────┤
│  ✅ Réponse reçue du Directeur                      │
│                                                      │
│  Demande #1 - Jean Dupont - Mathématiques           │
│  Répondu le: 24/01/2024 à 09:30                    │
│                                                      │
│  📄 Réponse du Directeur:                           │
│  ┌───────────────────────────────────────────────┐ │
│  │ La réclamation est FONDÉE.                     │ │
│  │ Ancienne note: 8/20                            │ │
│  │ Nouvelle note: 13/20                           │ │
│  │ La note a été corrigée dans le système.       │ │
│  └───────────────────────────────────────────────┘ │
│                                                      │
│  [Répondre à l'étudiant]                           │
└─────────────────────────────────────────────────────┘
```

**Action de la Scolarité:**
1. La scolarité lit la réponse du directeur
2. Vérifie que la note a bien été modifiée (13/20)
3. Rédige la réponse finale pour l'étudiant

```
┌─────────────────────────────────────────────────────┐
│  SCOLARITÉ - Répondre à l'étudiant                  │
├─────────────────────────────────────────────────────┤
│  Réponse à Jean Dupont:                             │
│  ┌───────────────────────────────────────────────┐ │
│  │ Bonjour Jean,                                  │ │
│  │                                                │ │
│  │ Suite à votre réclamation concernant votre    │ │
│  │ note de Mathématiques, nous avons procédé à   │ │
│  │ une vérification approfondie.                  │ │
│  │                                                │ │
│  │ Le Directeur a demandé à votre enseignant     │ │
│  │ Prof. Martin Dubois de revoir votre copie.    │ │
│  │                                                │ │
│  │ Résultat: Votre réclamation est ACCEPTÉE.     │ │
│  │                                                │ │
│  │ Après vérification, il s'avère que deux       │ │
│  │ questions correctes n'avaient pas été         │ │
│  │ comptabilisées lors de la première correction.│ │
│  │                                                │ │
│  │ Votre note a été modifiée:                     │ │
│  │ Ancienne note: 8/20                            │ │
│  │ Nouvelle note: 13/20                           │ │
│  │                                                │ │
│  │ La modification est effective immédiatement   │ │
│  │ dans votre dossier académique.                 │ │
│  │                                                │ │
│  │ Cordialement,                                  │ │
│  │ Service Scolarité                              │ │
│  └───────────────────────────────────────────────┘ │
│                                                      │
│  Document officiel (optionnel):                     │
│  [Choisir un fichier] notification_officielle.pdf   │
│                                                      │
│  [Envoyer à l'étudiant]                            │
└─────────────────────────────────────────────────────┘
```

**Action:**
- La scolarité envoie la réponse finale
- Le système enregistre :
  - `reply_text = "Bonjour Jean..."`
  - `scolarite_reply_path = "notification_officielle.pdf"`
  - `replied_at = 24/01/2024 11:00`
  - `status = 'repondu'`
- L'étudiant peut maintenant voir la réponse

---

### Phase 6 : L'Étudiant reçoit la réponse finale

#### Jour 5 - L'Étudiant consulte sa demande
```
┌─────────────────────────────────────────────────────┐
│  ÉTUDIANT - Mes Demandes                            │
├─────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────┐│
│  │ #1 - Réclamation note Mathématiques            ││
│  │ Status: ✅ RÉPONDU                             ││
│  │ Répondu le: 24/01/2024 à 11:00                ││
│  │                                                 ││
│  │                      [Voir la réponse]         ││
│  └────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────┘
```

**L'étudiant clique sur "Voir la réponse" :**

```
┌─────────────────────────────────────────────────────┐
│  Détail de la demande #1                [Retour]    │
├─────────────────────────────────────────────────────┤
│  Status : ✅ RÉPONDU                                │
│  Créée le : 20/01/2024 à 14:30                     │
│  Répondu le : 24/01/2024 à 11:00                   │
│                                                      │
│  ✉️ RÉPONSE DE LA SCOLARITÉ                        │
│  ┌───────────────────────────────────────────────┐ │
│  │ Bonjour Jean,                                  │ │
│  │                                                │ │
│  │ Suite à votre réclamation concernant votre    │ │
│  │ note de Mathématiques, nous avons procédé à   │ │
│  │ une vérification approfondie.                  │ │
│  │                                                │ │
│  │ Résultat: Votre réclamation est ACCEPTÉE.     │ │
│  │                                                │ │
│  │ Votre note a été modifiée:                     │ │
│  │ Ancienne note: 8/20                            │ │
│  │ Nouvelle note: 13/20 ✅                        │ │
│  │                                                │ │
│  │ La modification est effective immédiatement.  │ │
│  │                                                │ │
│  │ Cordialement,                                  │ │
│  │ Service Scolarité                              │ │
│  └───────────────────────────────────────────────┘ │
│                                                      │
│  📎 Document officiel:                              │
│  [📄 notification_officielle.pdf] (245 KB)         │
└─────────────────────────────────────────────────────┘
```

**L'étudiant peut maintenant :**
- ✅ Voir que sa réclamation a été acceptée
- ✅ Constater que sa note est passée de 8/20 à 13/20
- ✅ Télécharger le document officiel
- ✅ Vérifier la nouvelle note dans "Mes notes"

---

### 9.3 Chronologie complète du processus

| Jour | Acteur | Action | Résultat |
|------|--------|--------|----------|
| **Jour 1** | Étudiant | Crée la demande | Status: en_attente |
| **Jour 1** | Scolarité | Envoie au directeur | sent_to_director_at |
| **Jour 2** | Directeur | Assigne à l'enseignant | assigned_by: directeur |
| **Jour 3** | Enseignant | Vérifie la copie | Analyse détaillée |
| **Jour 3** | Enseignant | Modifie la note 8→13 | Note mise à jour |
| **Jour 3** | Enseignant | Répond au directeur | teacher_reply_text |
| **Jour 4** | Directeur | Transmet à la scolarité | director_reply_text |
| **Jour 5** | Scolarité | Répond à l'étudiant | Status: repondu |
| **Jour 5** | Étudiant | Consulte la réponse | Voit note modifiée |

### 9.4 Délais de traitement
- **Réponse directe** : 2-5 jours ouvrés
- **Avec enseignant (scolarité)** : 5-10 jours ouvrés
- **Avec directeur + enseignant** : 10-15 jours ouvrés ← CE SCÉNARIO

### 9.5 Notifications
- L'étudiant doit consulter régulièrement sa page "Mes demandes"
- Quand le status passe à "Répondu", la réponse est visible
- La note modifiée apparaît immédiatement dans "Mes notes"

---

## ÉTAPE 10 : Actions Possibles pour l'Étudiant

### 10.1 Pendant le traitement (status: en_attente)
- ✅ Consulter les détails de sa demande
- ✅ Télécharger son document justificatif
- ✅ Créer une nouvelle demande
- ❌ Modifier la demande (non autorisé)
- ❌ Supprimer la demande (non autorisé)

### 10.2 Après réponse (status: repondu)
- ✅ Consulter la réponse de la scolarité
- ✅ Télécharger les documents de réponse
- ✅ Créer une nouvelle demande si nécessaire
- ❌ Répondre à la scolarité (pas de système de messagerie)

---

## 📊 Récapitulatif du Workflow Complet

### Diagramme de séquence - Scénario avec Directeur

```mermaid
sequenceDiagram
    participant E as Étudiant
    participant S as Scolarité
    participant D as Directeur
    participant T as Enseignant
    participant DB as Base de données

    E->>DB: Crée demande (status: en_attente)
    Note over E,DB: Jour 1 - 14:30
    
    S->>DB: Consulte demandes
    DB-->>S: Nouvelle demande visible
    S->>DB: Envoie au directeur
    Note over S,DB: Jour 1 - 09:00<br/>sent_to_director_at
    
    D->>DB: Consulte demandes reçues
    DB-->>D: Demande visible
    D->>DB: Assigne à enseignant
    Note over D,DB: Jour 2 - 10:30<br/>assigned_by='directeur'
    
    T->>DB: Consulte demandes assignées
    DB-->>T: Demande visible
    T->>T: Vérifie la copie d'examen
    T->>DB: Modifie note (8→13)
    Note over T,DB: Jour 3 - 13:00<br/>PUT /api/notes/{id}/teacher
    
    T->>DB: Répond au directeur
    Note over T,DB: Jour 3 - 14:15<br/>teacher_reply_text
    
    D->>DB: Consulte réponse enseignant
    DB-->>D: Réponse visible
    D->>DB: Transmet à scolarité
    Note over D,DB: Jour 4 - 09:30<br/>director_reply_text
    
    S->>DB: Consulte réponse directeur
    DB-->>S: Réponse visible
    S->>DB: Répond à l'étudiant
    Note over S,DB: Jour 5 - 11:00<br/>status='repondu'
    
    E->>DB: Consulte ses demandes
    DB-->>E: Demande avec réponse
    E->>E: Voit note modifiée 13/20 ✅
```

### Flux complet en 3 scénarios

#### Scénario A : Réponse directe (Simple)
```
Étudiant → Scolarité → Étudiant
Délai : 2-5 jours
```

#### Scénario B : Avec enseignant (Moyen)
```
Étudiant → Scolarité → Enseignant → Scolarité → Étudiant
Délai : 5-10 jours
```

#### Scénario C : Avec directeur (Complexe) ⭐
```
Étudiant → Scolarité → Directeur → Enseignant → Directeur → Scolarité → Étudiant
Délai : 10-15 jours

Détails du flux :
1. Étudiant crée demande
2. Scolarité escalade au Directeur
3. Directeur assigne à Enseignant
4. Enseignant vérifie et modifie la note
5. Enseignant répond au Directeur
6. Directeur transmet à Scolarité
7. Scolarité répond à l'Étudiant
8. Étudiant voit la réponse + note modifiée
```

---

## 🎯 Points Clés à Retenir

### Pour l'étudiant :
1. **Connexion obligatoire** avec email et mot de passe
2. **Formulaire simple** avec champs clairs
3. **Champs obligatoires** : Filière, Objet, Niveau d'étude
4. **Upload optionnel** de documents (max 5 MB)
5. **Suivi en temps réel** via "Mes demandes"
6. **Réponse visible** quand status = "Répondu"

### Sécurité :
- ✅ Authentification requise pour toutes les actions
- ✅ L'étudiant ne voit QUE ses propres demandes
- ✅ Validation des fichiers (taille, type)
- ✅ Pas de modification après envoi (intégrité)

### Limites :
- ❌ Pas de modification de demande après envoi
- ❌ Pas de suppression de demande
- ❌ Pas de messagerie directe avec la scolarité
- ❌ Pas de notification automatique (consultation manuelle)

---

## 📞 Support

En cas de problème :
- Contacter le service scolarité : scolarite@univ.fr
- Vérifier que le compte est bien créé
- S'assurer d'être connecté avec le bon rôle (etudiant)
