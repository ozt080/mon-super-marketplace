// 1. Importer (inclure) Express
const express = require('express');
const app = express();

// 2. Définir le port d'écoute (par défaut 3000 pour le front-end, nous prenons 5000 pour le back)
const port = 5000;

// 3. Middlewares : Permet à Express de comprendre le JSON
app.use(express.json());

// 4. Définir la première route de test
app.get('/', (req, res) => {
  res.send('Bienvenue sur l\'API de notre Marketplace !');
});

// 5. Lancer le serveur
app.listen(port, () => {
  console.log(`Serveur Back-end démarré sur le port ${port}`);
});