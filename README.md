# Projet ANSUTEN - Gestion des Thèmes et Projets

Ce projet est une application complète (Frontend Angular & API Backend) destinée à gérer les étudiants, les encadreurs et les thèmes/projets de fin d'études, conformément au cahier des charges.

## 📥 1. Installation

### Prérequis
- **Node.js** (v18+) et **npm** pour le frontend.
- **Angular CLI** (`npm install -g @angular/cli`).
- **Java 17+** et **Maven** pour le backend (Spring Boot).
- **MySQL** pour la base de données.

### Étape 1 : Base de données
Créez une base de données MySQL nommée `ansuten_db` :
```sql
CREATE DATABASE ansuten_db;
```

### Étape 2 : Frontend (Angular)
Clonez ou téléchargez le projet, puis installez les dépendances :
```bash
cd Projet_Angular-ANSUTEN
npm install
```

### Étape 3 : Backend (Spring Boot)
Assurez-vous que votre projet Spring Boot est correctement configuré (fichier `application.properties`) :
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/ansuten_db
spring.datasource.username=postgres
spring.datasource.password=votre_mot_de_passe
spring.jpa.hibernate.ddl-auto=update
spring.web.cors.allowed-origins=http://localhost:4200
```
Installez les dépendances Maven :
```bash
mvn clean install
```

---

## 🚀 2. Lancement

### Lancer le Backend
Depuis la racine de votre projet Spring Boot, exécutez la commande suivante :
```bash
mvn spring-boot:run
```
L'API REST sera accessible sur `http://localhost:8080`.

### Lancer le Frontend
Depuis le répertoire du projet Angular, exécutez le serveur de développement :
```bash
ng serve
```
Ouvrez votre navigateur et naviguez vers `http://localhost:4200/`.

---

## 📂 3. Structure du Projet (Frontend)

L'architecture Angular respecte les meilleures pratiques (Standalone Components, Signals, Reactive Forms) :

```text
src/app/
├── core/         # Interceptors, guards, configuration globale
├── features/     # Modules fonctionnels (domaines métiers)
│   ├── auth/         # Connexion, déconnexion
│   ├── dashboard/    # Tableau de bord et statistiques
│   ├── etudiants/    # CRUD Étudiants (liste, formulaire)
│   ├── encadreurs/   # CRUD Encadreurs (liste, formulaire)
│   └── themes/       # CRUD Thèmes (liste, formulaire)
├── layout/       # Éléments de structure (Sidebar, Navbar)
├── models/       # Interfaces TypeScript (Etudiant, Encadreur, Theme)
└── services/     # Services d'appel API HttpClient
```

---

## 🔌 4. Endpoints API REST

L'application consomme l'API REST suivante. Une **Collection Postman** est fournie dans le dossier `docs/ANSUTEN_Postman_Collection.json` pour faciliter vos tests. Importez ce fichier directement dans Postman.

### Étudiants (`/api/etudiants`)
- `GET /api/etudiants` : Liste tous les étudiants.
- `GET /api/etudiants/{id}` : Récupère un étudiant spécifique.
- `POST /api/etudiants` : Crée un nouvel étudiant.
- `PUT /api/etudiants/{id}` : Met à jour un étudiant existant.
- `DELETE /api/etudiants/{id}` : Supprime un étudiant.

### Encadreurs (`/api/encadreurs`)
- `GET /api/encadreurs` : Liste tous les encadreurs.
- `GET /api/encadreurs/{id}` : Récupère un encadreur spécifique.
- `POST /api/encadreurs` : Ajoute un encadreur.
- `PUT /api/encadreurs/{id}` : Met à jour un encadreur.
- `DELETE /api/encadreurs/{id}` : Supprime un encadreur.

### Thèmes / Projets (`/api/themes`)
- `GET /api/themes` : Liste tous les thèmes.
- `GET /api/themes/{id}` : Récupère les détails d'un thème.
- `POST /api/themes` : Soumet un nouveau thème (statut EN_ATTENTE).
- `PUT /api/themes/{id}` : Met à jour ou valide un thème.
- `DELETE /api/themes/{id}` : Supprime un thème.

### Statistiques (`/api/dashboard` - *Optionnel*)
- `GET /api/dashboard/stats` : Renvoie les statistiques globales.

---

## 📸 5. Captures d'écran

*Remplacez les liens ci-dessous par les chemins réels vers vos captures d'écran une fois générées. Vous pouvez placer vos images dans un dossier `docs/screenshots/`.*

### Tableau de bord
![Tableau de bord](./docs/screenshots/dashboard.png)
*Vue d'ensemble dynamique et professionnelle avec statistiques.*

### Liste et Recherche des Étudiants
![Liste des étudiants](./docs/screenshots/etudiants-list.png)
*Tableau avec fonction de recherche instantanée (Signals).*

### Formulaire d'Ajout d'un Thème
![Formulaire Thème](./docs/screenshots/theme-form.png)
*Formulaire réactif validant la sélection de l'étudiant et de l'encadreur.*
