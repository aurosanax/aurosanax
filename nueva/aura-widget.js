/* AUROSANAX · Aura · MUÑEQUITA FLOTANTE 0.1 (04/12/2026) · prueba
   Agrega a cualquier página una muñequita que abre a Aura. Uso: <script src="aura-widget.js" defer></script> */
(function(){
  if (window.__auraWidget) return; window.__auraWidget = true;
  var css = ''
   +'#auraBtn{position:fixed;right:10px;bottom:86px;z-index:9998;width:78px;height:143px;border:0;padding:0;background:none;cursor:pointer;filter:drop-shadow(0 8px 16px rgba(125,31,76,.35))}'
   +'@media(min-width:961px){#auraBtn{bottom:20px;width:96px;height:176px}}'
   +'#auraBtn svg{width:100%;height:100%}'
   +'#auraGlobo{position:fixed;right:92px;bottom:180px;max-width:210px;z-index:9998;background:#fff;color:#7d1f4c;font:600 13px Montserrat,system-ui,sans-serif;padding:9px 12px;border-radius:14px 14px 4px 14px;box-shadow:0 6px 18px rgba(0,0,0,.12);border:1px solid #f2d4e3;max-width:180px;cursor:pointer}'
   +'@media(min-width:961px){#auraGlobo{bottom:150px;right:112px}}'
   +'#auraPanel{position:fixed;inset:auto 12px 12px auto;z-index:9999;width:min(420px,calc(100vw - 24px));height:min(640px,calc(100vh - 24px));background:#fff;border-radius:22px;box-shadow:0 20px 60px rgba(0,0,0,.25);overflow:hidden;display:none;flex-direction:column;border:1px solid #f2d4e3}'
   +'#auraPanel.abierto{display:flex}'
   +'#auraPanel .tope{display:flex;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(135deg,#7d1f4c,#c83d82);color:#fff;font:600 14px Montserrat,system-ui,sans-serif}'
   +'#auraPanel .tope svg{width:38px;height:38px;flex:none}'
   +'#auraPanel .tope button{margin-left:auto;background:rgba(255,255,255,.2);color:#fff;border:0;border-radius:10px;font-size:18px;width:34px;height:34px;cursor:pointer}'
   +'#auraPanel iframe{flex:1;border:0;width:100%}'
   +'.aura-ojo{animation:auraParpadeo 4s infinite;transform-origin:center}'
   +'@keyframes auraParpadeo{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}'
   +'.aura-boca{transition:all .1s}'
   +'svg.aura-habla .aura-boca{animation:auraBoca .25s infinite alternate}'
   +'@keyframes auraBoca{from{ry:1.5}to{ry:5}}'
   +'#auraBtn .aura-cuerpo{animation:auraFlota 3s ease-in-out infinite}'
   +'@keyframes auraFlota{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}'
   +'#auraBtn.aura-habla .aura-cuerpo{animation:auraBaile .6s ease-in-out infinite}'
   +'@keyframes auraBaile{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-4px) rotate(-2deg)}75%{transform:translateY(-4px) rotate(2deg)}}'
   +'.aura-brazo{transform-origin:82px 72px;animation:auraSaludo 6s ease-in-out infinite}'
   +'@keyframes auraSaludo{0%,60%,100%{transform:rotate(0)}66%{transform:rotate(-14deg)}72%{transform:rotate(10deg)}78%{transform:rotate(-14deg)}84%{transform:rotate(10deg)}}'
   +'#auraGlobo b{display:block;color:#a82f68;margin-bottom:2px}#auraGlobo small{display:block;font-weight:500;color:#6f6268;margin-top:4px}#auraGlobo .x{position:absolute;top:2px;right:6px;font-size:12px;color:#999}'
   +'@media(prefers-reduced-motion:reduce){.aura-brazo{animation:none}}'
   +'@media(prefers-reduced-motion:reduce){.aura-ojo,#auraBtn .aura-cuerpo,svg.aura-habla .aura-boca{animation:none}}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  /* muñequita: doctora con bata blanca, cabello castaño y detalles rosados y dorados (dibujo propio) */
  /* muñeca de cuerpo entero: doctora con bata blanca, uniforme rosado, cabello castaño y detalles dorados (dibujo propio) */
  function cara(){ return ''
   +'<path d="M38 40c0-15 10-25 22-25s22 10 22 25c0 9-2 18-5 22H43c-3-4-5-13-5-22z" fill="#5a3426"/>'
   +'<ellipse cx="60" cy="42" rx="14" ry="16" fill="#f3c9a8"/>'
   +'<path d="M46 36c2-10 9-14 16-14 6 0 11 3 13 10-6-1-12-3-16-8-3 5-8 9-13 12z" fill="#5a3426"/>'
   +'<ellipse class="aura-ojo" cx="55" cy="43" rx="2" ry="2.4" fill="#3a2320"/>'
   +'<ellipse class="aura-ojo" cx="65" cy="43" rx="2" ry="2.4" fill="#3a2320"/>'
   +'<circle cx="51" cy="48" r="2.4" fill="#f4a6c4" opacity=".7"/><circle cx="69" cy="48" r="2.4" fill="#f4a6c4" opacity=".7"/>'
   +'<ellipse class="aura-boca" cx="60" cy="51.5" rx="3.5" ry="1.4" fill="#b03a6b"/>'
   +'<path d="M42 24c8-9 28-9 36 0" fill="none" stroke="#c83d82" stroke-width="3" stroke-linecap="round"/>'; }
  function muneca(id){ return ''
   +'<svg viewBox="0 0 120 220" aria-hidden="true"'+(id?' id="'+id+'"':'')+'>'
   +'<ellipse cx="60" cy="214" rx="30" ry="5" fill="#7d1f4c" opacity=".18"/>'
   +'<g class="aura-cuerpo">'
   /* piernas y zapatos */
   +'<rect x="49" y="150" width="9" height="52" rx="4" fill="#c83d82"/><rect x="62" y="150" width="9" height="52" rx="4" fill="#c83d82"/>'
   +'<path d="M45 200h15v8H43c0-4 1-8 2-8z" fill="#ffffff" stroke="#e7c98f" stroke-width="1.5"/><path d="M60 200h15c1 0 2 4 2 8H60z" fill="#ffffff" stroke="#e7c98f" stroke-width="1.5"/>'
   /* uniforme y bata */
   +'<path d="M44 66h32l6 52H38z" fill="#c83d82"/>'
   +'<path d="M36 66c6-5 14-7 24-7s18 2 24 7l8 90H28z" fill="#ffffff" stroke="#f2c8dc" stroke-width="2"/>'
   +'<path d="M52 62l8 16 8-16" fill="#c83d82"/>'
   +'<path d="M60 78v74" stroke="#f2c8dc" stroke-width="1.5"/>'
   +'<rect x="68" y="98" width="12" height="10" rx="2" fill="none" stroke="#f2c8dc" stroke-width="1.5"/>'
   +'<circle cx="72" cy="86" r="3" fill="#c9a24f"/>'
   /* estetoscopio */
   +'<path d="M50 66c-4 14-2 26 6 30 6 3 10-2 10-8" fill="none" stroke="#7d1f4c" stroke-width="2" stroke-linecap="round"/><circle cx="66" cy="88" r="3" fill="#7d1f4c"/>'
   /* brazo izquierdo (quieto) */
   +'<path d="M38 72c-6 14-8 30-6 46" stroke="#ffffff" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M38 72c-6 14-8 30-6 46" stroke="#f2c8dc" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="32" cy="121" r="5" fill="#f3c9a8"/>'
   /* brazo derecho (saluda) */
   +'<g class="aura-brazo"><path d="M82 72c10-4 16-14 18-28" stroke="#ffffff" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M82 72c10-4 16-14 18-28" stroke="#f2c8dc" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="100" cy="40" r="5.5" fill="#f3c9a8"/></g>'
   /* cuello y cabeza */
   +'<rect x="56" y="54" width="8" height="10" fill="#f3c9a8"/>'
   + cara()
   +'</g></svg>'; }
  function carita(id){ return '<svg viewBox="36 12 48 48" aria-hidden="true"'+(id?' id="'+id+'"':'')+'><circle cx="60" cy="36" r="24" fill="#fff"/>'+cara()+'</svg>'; }
  var btn=document.createElement('button'); btn.id='auraBtn'; btn.type='button'; btn.setAttribute('aria-label','Hablar con Aura, la asistente de AUROSANAX'); btn.innerHTML=muneca('auraCara');
  var globo=document.createElement('div'); globo.id='auraGlobo'; globo.innerHTML='<span class="x" aria-hidden="true">✕</span><b>👋 ¡Hola! Soy Aura</b>Tócame <u>una vez</u> y háblame con tu voz 🎤<small>Para terminar di: «Gracias Aura, nada más»</small>';
  var panel=document.createElement('div'); panel.id='auraPanel'; panel.setAttribute('role','dialog'); panel.setAttribute('aria-label','Aura, asistente de AUROSANAX');
  panel.innerHTML='<div class="tope">'+carita('auraCaraPanel')+'<span>Aura · tu asistente</span><button type="button" aria-label="Cerrar">✕</button></div>';
  var marco=null;
  function abrir(){
    if(!marco){ marco=document.createElement('iframe'); marco.title='Aura'; marco.allow='microphone; autoplay'; marco.src='asistente.html?modo=widget&auto=1&v=2'; panel.appendChild(marco); }
    panel.classList.add('abierto'); btn.style.display='none'; globo.style.display='none';
  }
  function cerrar(){
    [document.getElementById('auraCara'),document.getElementById('auraCaraPanel'),btn].forEach(function(c){c&&c.classList.remove('aura-habla');});
    panel.classList.remove('abierto'); btn.style.display='';
    try{ marco && marco.contentWindow.postMessage({aura:'pausar'},'*'); }catch(e){}
  }
  btn.addEventListener('click',abrir); globo.addEventListener('click',function(e){ if(e.target.classList.contains('x')){ globo.style.display='none'; return; } abrir(); });
  panel.querySelector('.tope button').addEventListener('click',cerrar);
  window.addEventListener('message',function(e){
    var d=e.data||{}; if(!d.aura) return;
    var caras=[document.getElementById('auraCara'),document.getElementById('auraCaraPanel')];
    if(d.aura==='hablando'){ caras.forEach(function(c){c&&c.classList.add('aura-habla');}); btn.classList.add('aura-habla'); }
    if(d.aura==='callada'){ caras.forEach(function(c){c&&c.classList.remove('aura-habla');}); btn.classList.remove('aura-habla'); }
    if(d.aura==='cerrar') setTimeout(cerrar,600);
  });
  function poner(){ document.body.appendChild(globo); document.body.appendChild(btn); document.body.appendChild(panel);  }
  if(document.body) poner(); else document.addEventListener('DOMContentLoaded',poner);
})();
