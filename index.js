require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ ok: true, msg: 'Comerzia API' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Hola Comerzia — servidor de prueba arrancado en puerto ${port}`);
});
