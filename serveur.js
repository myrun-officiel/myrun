const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('.'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/jeu.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'jeu.html'));
});

app.get('/jeu.html/', (req, res) => {
  res.sendFile(path.join(__dirname, 'jeu.html'));
});

app.get('/jeu', (req, res) => {
  res.sendFile(path.join(__dirname, 'jeu.html'));
});

app.listen(PORT, () => {
  console.log('Serveur lancé sur le port ' + PORT);
});

