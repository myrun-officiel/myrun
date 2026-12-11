const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));
app.get('/', (req, res) => { res.sendFile(__dirname + '/index.html'); });
let joueurs = {};
let winners = [];
app.post('/demande-code', (req, res) => {
  let { numero, nom, mise } = req.body;
  let code = Math.floor(1000 + Math.random() * 9000).toString();
  joueurs[numero] = { nom, mise, code, paye: false, date: new Date().toLocaleString() };
  console.log("Demande :", numero, "Code :", code);
  res.json({ ok: true });
});
app.get('/admin/joueurs', (req, res) => {
  if (req.query.mdp !== "1980") return res.json({ ok: false, message: "Mauvais mdp" });
  res.json({ ok: true, joueurs, winners });
});
app.post('/admin/valider', (req, res) => {
  let { mdp, numero } = req.body;
  if (mdp !== "1980") return res.json({ ok: false });
  if (!joueurs[numero]) return res.json({ ok: false });
  joueurs[numero].paye = true;
  res.json({ ok: true, code: joueurs[numero].code });
});
app.post('/verifier-code', (req, res) => {
  let { numero, code } = req.body;
  let j = joueurs[numero];
  if (!j) return res.json({ ok: false, message: "Demande d'abord un code" });
  if (!j.paye) return res.json({ ok: false, message: "Pas encore validé" });
  if (j.code !== code) return res.json({ ok: false, message: "Code faux !" });
  res.json({ ok: true });
});
app.post('/winner', (req, res) => {
  let { numero, nom, mise, gain, total } = req.body;
  winners.push({ numero, nom, mise, gain, total, date: new Date().toLocaleString() });
  res.json({ ok: true });
});
app.listen(3000, () => console.log("Serveur MY RUN lancé"));
