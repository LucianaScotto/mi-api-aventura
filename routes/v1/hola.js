const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.status(200).json({
    mensaje: "¡Bienvenido a la versión 1 de nuestra API!",
  });
});

module.exports = router;