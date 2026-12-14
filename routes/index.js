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

const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || '1234';

router.get('/login', function (req, res) {
  res.render('login', { errores: [] });
});

router.post('/login', function (req, res) {
  const usuario = (req.body.usuario || '').trim();
  const contrasena = req.body.contrasena || '';

  if (usuario === ADMIN_USER && contrasena === ADMIN_PASS) {
    req.session.logged = true;
    req.session.user = { name: usuario, role: 'admin' };
    return res.redirect('/');
  }

  return res.status(401).render('login', {
    errores: ['Usuario o contrasena incorrectos.']
  });
});

router.get('/logout', function (req, res, next) {
  req.session.destroy(function (err) {
    if (err) return next(err);
    res.redirect('/');
  });
});

router.post('/detalle/:id/eliminar', auth, function (req, res, next) {
  const eliminada = productos.remove(req.params.id);
  if (!eliminada) {
    const err = new Error('No se encontro la camiseta para eliminar.');
    err.status = 404;
    return next(err);
  }
  res.redirect('/');
});

module.exports = router;