// Botón «Copiar» de la página de gracias. Si el portapapeles no está
// disponible, selecciona la dirección para copiarla a mano.
(function () {
  'use strict';
  var URL_CONECTOR = 'https://mcp.dgdesignmodeling.com/mcp';
  var code = document.getElementById('url');
  var btn = document.getElementById('copiar');
  var estado = document.getElementById('estado-copia');
  if (!code || !btn) return;
  code.textContent = URL_CONECTOR;
  btn.addEventListener('click', function () {
    function ok() {
      btn.textContent = 'Copiada'; btn.classList.add('ok');
      estado.textContent = 'Dirección copiada. Ahora pégala en tu Claude o tu ChatGPT.';
      setTimeout(function () { btn.textContent = 'Copiar'; btn.classList.remove('ok'); }, 2000);
    }
    function aMano() {
      var r = document.createRange(); r.selectNodeContents(code);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      estado.textContent = 'Tu navegador no dejó copiar: la dirección quedó seleccionada, cópiala a mano.';
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(URL_CONECTOR).then(ok, aMano);
    else aMano();
  });
})();
