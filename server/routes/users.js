// oscar dominguez

const express = require('express');
const router = express.Router();

const users = [
  { id: 1, nombre: 'Juan Perez', edad: 25 },
  { id: 2, nombre: 'Maria Lopez', edad: 30 }
];

router.get('/user/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }
});

module.exports = router;
