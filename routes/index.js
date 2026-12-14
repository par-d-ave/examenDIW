const express = require('express');
const router = express.Router();
const productos = require('../data/productos');

router.get('/', function (req, res) {
  const camisetasOferta = productos.getOfertas();
  res.render('index', { camisetasOferta: camisetasOferta });
});

module.exports = router;