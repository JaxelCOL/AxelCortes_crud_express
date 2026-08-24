require('dotenv').config();
const express = require('express');
const app = express();

const PORT = process.env.MIPUERTO || process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('API Rest Full con express usando ES Module');
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});