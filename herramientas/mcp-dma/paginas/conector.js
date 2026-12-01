// Formulario de la landing del conector. Valida en el navegador, envía a
// /api/lead y, si sale bien, lleva a /conector/gracias. Si falla, muestra el
// motivo y deja todo lo escrito en su sitio. El servidor vuelve a validar todo.
(function () {
  'use strict';
  var WHATSAPP = 'https://wa.me/593984372010?text=' + encodeURIComponent('Hola, quiero el conector MCP de Design Modeling Academy');
  var form = document.getElementById('form-lead');
  if (!form) return;
  var boton = document.getElementById('enviar');
  var general = document.getElementById('error-general');
  var campos = ['nombre', 'correo', 'whatsapp'];
  var CORREO = /^[^\s@<>()",;:\\[\]]{1,64}@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,24}$/i;

  function valor(id) { return (document.getElementById(id).value || '').replace(/\s+/g, ' ').trim(); }

  function marcar(id, mensaje) {
    var input = document.getElementById(id);
    var p = document.getElementById('error-' + id);
    if (mensaje) {
      input.setAttribute('aria-invalid', 'true');
      p.textContent = mensaje;
      p.hidden = false;
    } else {
      input.removeAttribute('aria-invalid');
      p.textContent = '';
      p.hidden = true;
    }
  }

  function mostrarGeneral(texto, conWhatsapp) {
    general.textContent = texto + ' ';
    if (conWhatsapp) {
      var a = document.createElement('a');
      a.href = WHATSAPP; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = 'Escribir por WhatsApp';
      general.appendChild(a);
    }
    general.hidden = false;
  }

  function validarTelefono(prefijo, numero) {
    if (/[^\d\s()+.\-]/.test(numero)) return false;
    var d = numero.replace(/\D/g, '');
    if (numero.charAt(0) === '+' || d.indexOf('00') === 0) return d.replace(/^00/, '').length >= 8 && d.length <= 17;
    d = d.replace(/^0+/, '');
    if (prefijo === '593' && d.indexOf('593') === 0 && d.length >= 11) d = d.slice(3);
    if (prefijo === '593') return /^(9\d{8}|[2-7]\d{7})$/.test(d);
    return d.length >= 7 && d.length <= 13;
  }

  function validar() {
    var errores = {};
    var nombre = valor('nombre');
    var correo = valor('correo');
    var tel = valor('whatsapp');
    var prefijo = document.getElementById('prefijo').value;
    if (nombre.length < 2) errores.nombre = 'Escribe tu nombre.';
    else if (/[<>{}\\/@]|https?:|www\./i.test(nombre)) errores.nombre = 'Escribe solo tu nombre y apellido.';
    if (!correo) errores.correo = 'Escribe tu correo.';
    else if (!CORREO.test(correo)) errores.correo = 'Revisa el correo: parece incompleto.';
    if (!tel) errores.whatsapp = 'Escribe tu número de WhatsApp.';
    else if (!validarTelefono(prefijo, tel)) errores.whatsapp = prefijo === '593'
      ? 'Revisa el número: un celular de Ecuador tiene 10 dígitos y empieza con 09.'
      : 'Revisa el número de WhatsApp y el prefijo del país.';
    return errores;
  }

  function pintar(errores) {
    var primero = null;
    campos.forEach(function (id) {
      marcar(id, errores[id]);
      if (errores[id] && !primero) primero = id;
    });
    if (primero) document.getElementById(primero).focus();
    return !primero;
  }

  // Al corregir un campo marcado, se quita su aviso.
  campos.forEach(function (id) {
    document.getElementById(id).addEventListener('input', function () {
      if (this.getAttribute('aria-invalid') === 'true') marcar(id, '');
    });
  });
  document.getElementById('prefijo').addEventListener('change', function () {
    document.getElementById('whatsapp').placeholder = this.value === '593' ? '09XXXXXXXX' : 'Tu número';
  });

  function ocupado(si) {
    boton.disabled = si;
    boton.textContent = si ? 'Enviando…' : 'Quiero el conector';
    form.setAttribute('aria-busy', si ? 'true' : 'false');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    general.hidden = true;
    if (!pintar(validar())) return;

    var datos = {
      nombre: valor('nombre'),
      correo: valor('correo'),
      prefijo: document.getElementById('prefijo').value,
      whatsapp: valor('whatsapp'),
      sitio_web: document.getElementById('sitio_web').value
    };
    ocupado(true);
    var control = 'AbortController' in window ? new AbortController() : null;
    var reloj = control ? setTimeout(function () { control.abort(); }, 20000) : null;

    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(datos),
      credentials: 'same-origin',
      signal: control ? control.signal : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { estado: r.status, j: j }; });
    }).then(function (res) {
      if (reloj) clearTimeout(reloj);
      if (res.estado === 200 && res.j.ok) {
        window.location.assign('/conector/gracias');
        return;
      }
      ocupado(false);
      if (res.estado === 400 && res.j.campos) {
        pintar(res.j.campos);
        mostrarGeneral(res.j.error || 'Revisa los campos marcados.', false);
        return;
      }
      mostrarGeneral(res.j.error || 'No pudimos registrar tus datos en este momento. Inténtalo de nuevo en unos minutos.', true);
    }).catch(function () {
      if (reloj) clearTimeout(reloj);
      ocupado(false);
      mostrarGeneral('No hubo conexión con el servidor. Revisa tu internet e inténtalo de nuevo; lo que escribiste sigue aquí.', true);
    });
  });
})();
