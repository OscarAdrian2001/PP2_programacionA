// Oscar dominguez

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

const userRoutes = require('./routes/users');

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'client')));

app.use('/api', userRoutes);

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
