const store = require('./jsonStoreSyncCamisetas');

function getOfertas() {
  return store.getAll().filter((item) => Boolean(item.oferta));
}

function getEstilos() {
  return Array.from(store.getDistinct('estilo'));
}

function getPorEstilo(estilo) {
  return store.getAll().filter(
    (item) => item.estilo && item.estilo.toLowerCase() === String(estilo).toLowerCase()
  );
}

function getColoresPorEstilo(estilo) {
  const colores = store
    .getAll()
    .filter((item) => item.estilo && item.estilo.toLowerCase() === String(estilo).toLowerCase())
    .map((item) => item.color)
    .filter(Boolean);
  return Array.from(new Set(colores));
}

module.exports = {
  ...store,
  getOfertas,
  getEstilos,
  getPorEstilo,
  getColoresPorEstilo
};