const express = require('express');
const router = express.Router();
const productos = require('../data/productos');
const auth = require('../middleware/auth');

router.get('/', function (req, res) {
  const camisetasOferta = productos.getOfertas();
  res.render('index', { camisetasOferta: camisetasOferta });
});

router.get('/categoria/:estilo', function (req, res, next) {
  const estilo = req.params.estilo;
  const coloresDisponibles = productos.getColoresPorEstilo(estilo);
  const colorSeleccionado = req.query.color || '';
  let camisetas = productos.getPorEstilo(estilo);

  if (!camisetas.length && !coloresDisponibles.length) {
    const err = new Error('El estilo solicitado no existe.');
    err.status = 404;
    return next(err);
  }

  if (colorSeleccionado) {
    camisetas = camisetas.filter(function (item) {
      return item.color === colorSeleccionado;
    });
  }

  res.render('categoria', {
    estilo: estilo,
    camisetas: camisetas,
    coloresDisponibles: coloresDisponibles,
    colorSeleccionado: colorSeleccionado
  });
});

router.get('/detalle/:id', function (req, res, next) {
  const camiseta = productos.getById(req.params.id);
  if (!camiseta) {
    const err = new Error('La camiseta solicitada no existe.');
    err.status = 404;
    return next(err);
  }
  res.render('detalle', { camiseta: camiseta });
});

router.get('/sobre-nosotros', function (req, res) {
  res.render('sobre-nosotros');
});

module.exports = router;