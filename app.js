const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const session = require('express-session');

const indexRouter = require('./routes/index');
const productos = require('./data/productos');

const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'camisetasshop-secret-key',
    resave: false,
    saveUninitialized: false
  })
);

app.use(function (req, res, next) {
  res.locals.session = req.session;
  res.locals.estilosNav = productos.getEstilos();
  next();
});

app.use('/', indexRouter);

app.use(function (req, res, next) {
  next(createError(404, 'La pagina solicitada no existe.'));
});

app.use(function (err, req, res, next) {
  res.locals.message = err.message || 'Ha ocurrido un error inesperado.';
  res.locals.error = req.app.get('env') === 'development' ? err : { status: err.status || 500 };
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;