document.addEventListener('DOMContentLoaded', function () {
  var principal = document.getElementById('imagen-principal');
  var miniaturas = document.querySelectorAll('.miniatura-btn');

  if (!principal || !miniaturas.length) return;

  miniaturas.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var nuevaSrc = btn.getAttribute('data-src');
      if (nuevaSrc) {
        principal.setAttribute('src', nuevaSrc);
      }
      miniaturas.forEach(function (item) {
        item.classList.remove('is-active');
      });
      btn.classList.add('is-active');
    });
  });
});