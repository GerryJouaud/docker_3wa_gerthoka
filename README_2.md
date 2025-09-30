## Membres du groupe : 

- Thomas Zadikian
- Gerry Jouaud
- Erika Andre Do Brito

## Exercices 
### Dockerfile #1 : L'erreur subtile
- Les commandes ne sont pas dans un tableau.`CMD ["npm", "start"]`


### Dockerfile #2 : L'ordre compte !
1. 

### Dockerfile #3 : L'image géante
```
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
EXPOSE 3000
CMD ["node", "server.js"]
```
3. Elle fait 1GB car on prend une image node v18 qui est plus lourde.

Hint: Ne pas faire de `npm run build`.

### Exercice Pratique 4 : Débugger un docker-compose.yml
Pas d'erreur de BDD ?
#### CHECKPOINT 4 :
"Quelle commande pour voir les logs d'un seul service dans docker-compose ?"
- docker logs {nom ou  id container}

Quelqu'un explique le concept de healthcheck :
- Série de tests pour voir si le container fonctionne bien avec une série d'instructions.
`HEALTHCHECK --interval=1m --timeout=30s --retries=3 CMD curl --fail http://localhost:2368/ || exit 1`

### Exercice Pratique 5 : Challenge d'Optimisation
```
// Dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --only=production

FROM node:18-alpine AS runner
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules

COPY . .

EXPOSE 3000
CMD ["node", "src/server.js"]
```

```
node_modules
npm-debug.log
Dockerfile
.dockerignore
.git
.gitignore
```

"Pourquoi npm ci est meilleur que npm install en production ?"
- `npm install` peut modifier le package-lock dans l'image alors que `npm ci` non. 
- `npm ci`est plus rapide