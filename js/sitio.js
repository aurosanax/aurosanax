/* AUROSANAX · comportamiento del sitio (menú, filtros, datos del centro). Sin cookies ni rastreadores. v1.0.0 */
(function(){
  'use strict';
  var C = window.AUROSANAX_CENTRO || {};

  function vacio(v){ return v === undefined || v === null || String(v).trim() === ''; }

  // 1) Datos del centro: [data-centro="campo"] recibe el texto; [data-si="campo"] se oculta si el campo está vacío.
  document.querySelectorAll('[data-si]').forEach(function(el){
    var campos = el.getAttribute('data-si').split(',');
    var falta = campos.some(function(c){ return vacio(C[c.trim()]); });
    if(falta) el.classList.add('oculto');
  });
  document.querySelectorAll('[data-centro]').forEach(function(el){
    var v = C[el.getAttribute('data-centro')];
    if(!vacio(v)) el.textContent = v;
  });
  document.querySelectorAll('[data-centro-href]').forEach(function(el){
    var v = C[el.getAttribute('data-centro-href')];
    if(!vacio(v)) el.setAttribute('href', v);
  });
  var foto = document.querySelectorAll('[data-foto-doctora]');
  if(!vacio(C.foto_doctora)){
    foto.forEach(function(box){
      var img = new Image();
      img.src = C.foto_doctora; img.alt = vacio(C.doctora_nombre) ? 'Médica de AUROSANAX' : C.doctora_nombre;
      img.loading = 'lazy'; img.decoding = 'async';
      box.innerHTML = ''; box.appendChild(img);
    });
  }

  // 2) WhatsApp con mensaje según la página: <a data-wa="texto">
  var numero = String(C.whatsapp || '593984567660').replace(/\D/g,'');
  document.querySelectorAll('[data-wa]').forEach(function(a){
    var t = a.getAttribute('data-wa') || 'Hola, deseo información para agendar una cita en AUROSANAX.';
    a.href = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(t);
    a.target = '_blank'; a.rel = 'noopener';
  });

  // 3) Menú del celular
  var panel = document.getElementById('panelMenu');
  var abrir = document.getElementById('abrirMenu');
  function cerrarMenu(){ if(panel){ panel.classList.remove('abierto'); panel.setAttribute('aria-hidden','true'); if(abrir) abrir.setAttribute('aria-expanded','false'); } }
  if(panel && abrir){
    abrir.addEventListener('click', function(){ panel.classList.add('abierto'); panel.setAttribute('aria-hidden','false'); abrir.setAttribute('aria-expanded','true'); });
    panel.addEventListener('click', function(e){ if(e.target === panel || e.target.closest('.cerrar') || e.target.closest('a')) cerrarMenu(); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') cerrarMenu(); });
  }

  // 3b) Botón «Menú» de la barra inferior abre el mismo panel; «Agendar» lleva el servicio de la página
  var abrirApp = document.getElementById('abrirMenuApp');
  if(panel && abrirApp){ abrirApp.addEventListener('click', function(){ panel.classList.add('abierto'); panel.setAttribute('aria-hidden','false'); }); }
  var principalAgendar = document.querySelector('.cabecera-esp .btn-principal[href^="formulariocita.html"]');
  var agendarApp = document.querySelector('[data-agendar]');
  if(principalAgendar && agendarApp) agendarApp.setAttribute('href', principalAgendar.getAttribute('href'));

  // 4) Filtros de especialidades
  var botones = document.querySelectorAll('.filtro');
  botones.forEach(function(b){
    b.addEventListener('click', function(){
      var f = b.getAttribute('data-filtro');
      botones.forEach(function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      document.querySelectorAll('.rejilla [data-grupo]').forEach(function(t){
        var g = (t.getAttribute('data-grupo') || '').split(' ');
        t.classList.toggle('oculto', f !== 'todos' && g.indexOf(f) < 0);
      });
    });
  });

  // 5) WhatsApp flotante: escondido mientras los botones principales están a la vista
  var flot = document.querySelector('.wa-flotante');
  var botonesPortada = document.querySelector('.portada .botones, .cabecera-esp .botones');
  if(flot && botonesPortada && 'IntersectionObserver' in window){
    new IntersectionObserver(function(ent){ flot.classList.toggle('escondido', ent[0].isIntersecting); }).observe(botonesPortada);
  }

  // 6) Inicio: mostrar el logo pequeño de la barra solo cuando el banner ya no se ve
  var banner = document.querySelector('.es-inicio .portada .foto');
  if(banner && 'IntersectionObserver' in window){
    new IntersectionObserver(function(ent){ document.body.classList.toggle('banner-fuera', !ent[0].isIntersecting); }).observe(banner);
  } else { document.body.classList.add('banner-fuera'); }

  // 7) Año del pie
  document.querySelectorAll('[data-anio]').forEach(function(el){ el.textContent = new Date().getFullYear(); });
})();
