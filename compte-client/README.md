# TP React — Compte Client

Frontend React (structure Create React App) pour l'API Spring Boot MS Banque.
Il permet de consulter les comptes, d'en ajouter et de les modifier avec Bootstrap et Axios.

## Prérequis

- Node.js et npm (Node.js 20 ou 22 recommandé pour ce TP).
- Le projet Spring Boot `ms-banque` du TP précédent, avec H2.
- Java 17 pour le backend.

## 1. Démarrer le backend

Dans le dossier `ms-banque`, lancer `MsBanqueApplication.java` dans IntelliJ
ou exécuter :

```bash
mvn spring-boot:run
```

Vérifier que http://localhost:8082/banque/comptes renvoie les trois comptes JSON.
La base H2 et Swagger restent accessibles sur le port 8082.

## 2. Démarrer React

Dans le dossier `compte-client` :

```bash
npm install
npm start
```

Ouvrir http://localhost:3000. Aucune installation globale de create-react-app
n'est nécessaire : react-scripts est inclus dans les dépendances.

## 3. Communication avec le backend

Le TP indique /api/comptes, mais le contrôleur du projet Spring Boot précédent
utilise `@RequestMapping("/banque")`. La configuration est donc corrigée :

- URL locale de l'API : http://localhost:8082/banque/comptes
- `src/config.js` : `/banque`
- `package.json` : proxy de développement `http://localhost:8082`

Grâce au proxy de Create React App, le navigateur appelle son propre port 3000,
qui transmet la requête à Spring Boot ; aucune modification CORS du backend
n'est nécessaire en développement.

Pour adapter l'URL, copier éventuellement `.env.example` vers `.env`.
Une URL absolue inter-origines nécessite une configuration CORS côté backend.
Pour un déploiement du résultat de `npm run build`, configurer un reverse proxy
pour /banque ou une URL d'API autorisée par CORS.

## 4. Fonctionnement

- `CompteList<img width="661" height="377" alt="image" src="https://github.com/user-attachments/assets/9b3a906a-8d83-4dbc-b642-9fb8be9df902" />
.js` : GET lors du montage et après chaque enregistrement.
- `CompteForm.js` : POST pour ajouter, PUT pour modifier un compte sélectionné.
- `App.js` : coordonne l'état de sélection et le rafraîchissement de la liste.
- Axios envoie le solde sous forme de nombre et accepte du JSON.
- Les champs sont contrôlés avec useState.
- Les appels GET obsolètes sont annulés à la désactivation du composant.
- Les erreurs réseau sont affichées sans insérer de données fictives.

## 5. Test manuel

1. Vérifier que les trois comptes initiaux s'affichent.
2. Ajouter un compte de 1500 DH, de type COURANT, avec une date valide.
3. Observer le message de succès et la nouvelle ligne.
4. Cliquer sur Modifier, changer le solde puis enregistrer.
5. Vérifier les nouvelles valeurs dans la console H2.

Le projet contient le frontend uniquement ; le backend est le projet
MS Banque du TP précédent. Ce TP pédagogique conserve Create React App
pour respecter l'énoncé.
<img width="661" height="377" alt="image" src="https://github.com/user-attachments/assets/47916d7e-5297-45b6-b283-438bae600ccf" />

<img width="651" height="402" alt="image" src="https://github.com/user-attachments/assets/0b177022-245f-4510-90ce-a80581cc657f" />



