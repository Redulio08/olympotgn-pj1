/* OLYMPO · TGN — Scripts del sitio
   1. Menú móvil (botón hamburguesa)
   2. Aviso y consentimiento de cookies */

document.addEventListener('DOMContentLoaded', function () {

  /* 1. Menú móvil */
  var boton = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');

  if (boton && menu) {
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
      boton.textContent = abierto ? 'Cerrar' : 'Menú';
    });
  }

  /* 2. Aviso de cookies
     Se guarda la elección en localStorage ("olympo-cookies").
     Valores: "necesarias" o "todas". */
  var aviso = document.getElementById('aviso-cookies');
  var CLAVE = 'olympo-cookies';

  function leer() {
    try { return localStorage.getItem(CLAVE); } catch (e) { return null; }
  }

  function guardar(valor) {
    try { localStorage.setItem(CLAVE, valor); } catch (e) { /* sin almacenamiento */ }
    if (aviso) { aviso.hidden = true; }
  }

  if (aviso) {
    if (!leer()) { aviso.hidden = false; }

    document.getElementById('cookies-aceptar').addEventListener('click', function () {
      guardar('todas');
    });
    document.getElementById('cookies-rechazar').addEventListener('click', function () {
      guardar('necesarias');
    });
  }

  /* Enlace "Configurar cookies" del pie: vuelve a mostrar el aviso */
  var configurar = document.getElementById('configurar-cookies');
  if (configurar && aviso) {
    configurar.addEventListener('click', function (e) {
      e.preventDefault();
      aviso.hidden = false;
    });
  }
});
