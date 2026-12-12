## Binôme :

* Yassine FENTAOUI

* Bilal SGHIR

# API de réservation de créneaux

TP final Node.js. L'objectif est de créer une petite API REST pour créer un compte, se connecter avec un token et réserver des créneaux horaires. Tout est stocké en mémoire (pas de base de données).

## Lancer le serveur

node src/server.js

Le serveur tourne sur http://localhost:3000

## Les routes

- POST /auth/register : inscription (name, email, password)
- POST /auth/login : connexion, renvoie un token
- GET /slots : voir la liste des créneaux et leur disponibilité
- POST /slots/:id/book : réserver un créneau libre

Pour les deux routes `/slots`, il faut passer le token reçu dans le header `Authorization`.

## Organisation des fichiers

- routes/ : les routes de l'API
- controllers/ : le traitement des requêtes et les codes HTTP
- models/ : les tableaux en mémoire et les fonctions pour les modifier
- middlewares/ : vérification du token avant d'accéder aux créneaux
- server.js : lancement du serveur HTTP
