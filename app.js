import express from 'express';
import dotenv from 'dotenv';


dotenv.config();

const app = express();


const PORT = process.env.MIPUERTO || process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('API Rest Full con express ES Module');
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto http://localhost:${PORT}`);
});