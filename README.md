# NodeJS CRUD API - Planets 🪐

API RESTful Node.js avec une base de données PostgreSQL pour gérer les données de planètes récupérées depuis une API GraphQL externe (Star Wars).

## 📋 Vue d'ensemble

Ce projet implémente une CRUD (Create, Read, Update, Delete) API REST qui :
- Récupère les données des planètes depuis l'API GraphQL
- Stocke les données dans une base de données PostgreSQL
- Expose des endpoints RESTful pour interroger et manipuler les données

## 🚀 Démarrage rapide

### Prérequis
- Node.js 18+ et npm
- Docker et Docker Compose (optionnel, pour la BD)

### Installation

1. Cloner le repository et installer les dépendances :
```bash
npm install
```

2. **Avec Docker** :
```bash
docker-compose up -d
```

3. **Sans Docker** :
Assurer que PostgreSQL est installé localement et configurer les variables d'environnement.

### Lancer l'application

**Mode développement** :
```bash
npm run dev
```

L'API sera disponible sur `http://localhost:3000`

## 📡 Endpoints API

### Planets

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/planets` | Récupérer toutes les planètes |
| GET | `/api/planets/:id` | Récupérer une planète par ID |
| POST | `/api/planets` | Créer une nouvelle planète |
| PUT | `/api/planets/:id` | Mettre à jour une planète |
| DELETE | `/api/planets/:id` | Supprimer une planète |

### Réponse exemple
```json
{
  "id": 1,
  "name": "Tatooine",
  "population": "200000",
  "terrains": ["desert"],
  "climates": ["arid"]
}
```

## 🛠️ Structure du projet

```
src/
├── server.ts          # Point d'entrée Express
├── db.ts              # Configuration Sequelize
├── models/
│   └── planet.ts      # Modèle Planet
├── routes/
│   └── planets.ts     # Routes CRUD
└── scripts/
    └── seedPlanets.ts # Script de seed initial
```

## 📦 Technologies utilisées

- **Express.js** 
- **TypeScript** 
- **Sequelize** - ORM pour PostgreSQL
- **PostgreSQL** 
- **GraphQL Request** - Client GraphQL
- **Docker**


## 💾 Base de données

La base de données PostgreSQL s'exécute dans un conteneur Docker avec :
- **Utilisateur** : postgres
- **Mot de passe** : postgres
- **Base de données** : postgres
- **Port** : 5432

Les données sont persistées dans un volume Docker `db_data`.

## 🔄 Source des données

Les données proviennent du endpoint GraphQL :
```
https://swapi-graphql.netlify.app/.netlify/functions/index
```

Query utilisée :
```graphql
query Query {
  allPlanets {
    planets {
      name
      population
      terrains
      climates
    }
  }
}
```