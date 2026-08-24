import express from 'express';
import 'dotenv/config';

const app = express();
const PORT = process.env.MIPUERTO || process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('API Rest Full con express');
});

app.listen(PORT, () => {
  console.log(`Servidor ES Module corriendo en http://localhost:${PORT}`);
});