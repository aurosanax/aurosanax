/* AUROSANAX · Aura · MUÑEQUITA FLOTANTE 0.1 (04/12/2026) · prueba
   Agrega a cualquier página una muñequita que abre a Aura. Uso: <script src="aura-widget.js" defer></script> */
(function(){
  if (window.__auraWidget) return; window.__auraWidget = true;
  var css = ''
   +'#auraBtn{position:fixed;right:16px;bottom:90px;z-index:9998;width:84px;height:84px;border:0;padding:0;background:none;cursor:pointer;filter:drop-shadow(0 8px 16px rgba(125,31,76,.35))}'
   +'@media(min-width:961px){#auraBtn{bottom:24px}}'
   +'#auraBtn svg{width:100%;height:100%}'
   +'#auraGlobo{position:fixed;right:104px;bottom:110px;max-width:210px;z-index:9998;background:#fff;color:#7d1f4c;font:600 13px Montserrat,system-ui,sans-serif;padding:9px 12px;border-radius:14px 14px 4px 14px;box-shadow:0 6px 18px rgba(0,0,0,.12);border:1px solid #f2d4e3;max-width:180px;cursor:pointer}'
   +'@media(min-width:961px){#auraGlobo{bottom:56px}}'
   +'#auraPanel{position:fixed;inset:auto 12px 12px auto;z-index:9999;width:min(420px,calc(100vw - 24px));height:min(640px,calc(100vh - 24px));background:#fff;border-radius:22px;box-shadow:0 20px 60px rgba(0,0,0,.25);overflow:hidden;display:none;flex-direction:column;border:1px solid #f2d4e3}'
   +'#auraPanel.abierto{display:flex}'
   +'#auraPanel .tope{display:flex;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(135deg,#7d1f4c,#c83d82);color:#fff;font:600 14px Montserrat,system-ui,sans-serif}'
   +'#auraPanel .tope svg{width:38px;height:38px;flex:none}'
   +'#auraPanel .tope button{margin-left:auto;background:rgba(255,255,255,.2);color:#fff;border:0;border-radius:10px;font-size:18px;width:34px;height:34px;cursor:pointer}'
   +'#auraPanel iframe{flex:1;border:0;width:100%}'
   +'.aura-ojo{animation:auraParpadeo 4s infinite;transform-origin:center}'
   +'@keyframes auraParpadeo{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}'
   +'.aura-boca{transition:all .1s}'
   +'.aura-habla .aura-boca{animation:auraBoca .25s infinite alternate}'
   +'@keyframes auraBoca{from{ry:1.5}to{ry:5}}'
   +'#auraBtn .aura-cuerpo{animation:auraFlota 3s ease-in-out infinite}'
   +'@keyframes auraFlota{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}'
   +'.aura-brazo{transform-origin:76px 78px;animation:auraSaludo 6s ease-in-out infinite}'
   +'@keyframes auraSaludo{0%,70%,100%{transform:rotate(0)}75%{transform:rotate(-18deg)}80%{transform:rotate(8deg)}85%{transform:rotate(-18deg)}90%{transform:rotate(8deg)}}'
   +'#auraGlobo b{display:block;color:#a82f68;margin-bottom:2px}#auraGlobo small{display:block;font-weight:500;color:#6f6268;margin-top:4px}#auraGlobo .x{position:absolute;top:2px;right:6px;font-size:12px;color:#999}'
   +'@media(prefers-reduced-motion:reduce){.aura-brazo{animation:none}}'
   +'@media(prefers-reduced-motion:reduce){.aura-ojo,#auraBtn .aura-cuerpo,.aura-habla .aura-boca{animation:none}}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  /* muñequita: doctora con bata blanca, cabello castaño y detalles rosados y dorados (dibujo propio) */
  function muneca(id){ return ''
   +'<svg viewBox="0 0 100 100" aria-hidden="true"'+(id?' id="'+id+'"':'')+'>'
   +'<circle cx="50" cy="50" r="48" fill="#fff" stroke="#c9a24f" stroke-width="3"/>'
   +'<g class="aura-cuerpo">'
   +'<path d="M18 96c2-18 14-28 32-28s30 10 32 28z" fill="#ffffff" stroke="#f2c8dc" stroke-width="2"/>'
   +'<g class="aura-brazo"><path d="M76 78c6-6 9-14 10-22" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M76 78c6-6 9-14 10-22" stroke="#f2c8dc" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="86" cy="53" r="4.5" fill="#f3c9a8"/></g>'
   +'<path d="M42 70l8 12 8-12" fill="#c83d82"/>'
   +'<circle cx="68" cy="84" r="3" fill="#c9a24f"/>'
   +'<path d="M26 46c0-17 11-28 24-28s24 11 24 28c0 10-3 20-6 24H32c-3-4-6-14-6-24z" fill="#5a3426"/>'
   +'<ellipse cx="50" cy="48" rx="16" ry="18" fill="#f3c9a8"/>'
   +'<path d="M34 42c2-12 10-17 18-17 7 0 13 4 15 12-7-1-14-4-18-9-3 6-9 11-15 14z" fill="#5a3426"/>'
   +'<ellipse class="aura-ojo" cx="44" cy="49" rx="2.2" ry="2.6" fill="#3a2320"/>'
   +'<ellipse class="aura-ojo" cx="56" cy="49" rx="2.2" ry="2.6" fill="#3a2320"/>'
   +'<circle cx="40" cy="55" r="2.6" fill="#f4a6c4" opacity=".7"/><circle cx="60" cy="55" r="2.6" fill="#f4a6c4" opacity=".7"/>'
   +'<ellipse class="aura-boca" cx="50" cy="58.5" rx="4" ry="1.5" fill="#b03a6b"/>'
   +'<path d="M30 30c8-10 32-10 40 0" fill="none" stroke="#c83d82" stroke-width="3" stroke-linecap="round"/>'
   +'</g></svg>'; }

  var btn=document.createElement('button'); btn.id='auraBtn'; btn.type='button'; btn.setAttribute('aria-label','Hablar con Aura, la asistente de AUROSANAX'); btn.innerHTML=muneca('auraCara');
  var globo=document.createElement('div'); globo.id='auraGlobo'; globo.innerHTML='<span class="x" aria-hidden="true">✕</span><b>👋 ¡Hola! Soy Aura</b>Tócame <u>una vez</u> y háblame con tu voz 🎤<small>Para terminar di: «Gracias Aura, nada más»</small>';
  var panel=document.createElement('div'); panel.id='auraPanel'; panel.setAttribute('role','dialog'); panel.setAttribute('aria-label','Aura, asistente de AUROSANAX');
  panel.innerHTML='<div class="tope">'+muneca('auraCaraPanel')+'<span>Aura · tu asistente</span><button type="button" aria-label="Cerrar">✕</button></div>';
  var marco=null;
  function abrir(){
    if(!marco){ marco=document.createElement('iframe'); marco.title='Aura'; marco.allow='microphone; autoplay'; marco.src='asistente.html?modo=widget&auto=1'; panel.appendChild(marco); }
    panel.classList.add('abierto'); btn.style.display='none'; globo.style.display='none';
  }
  function cerrar(){
    panel.classList.remove('abierto'); btn.style.display='';
    try{ marco && marco.contentWindow.postMessage({aura:'pausar'},'*'); }catch(e){}
  }
  btn.addEventListener('click',abrir); globo.addEventListener('click',function(e){ if(e.target.classList.contains('x')){ globo.style.display='none'; return; } abrir(); });
  panel.querySelector('.tope button').addEventListener('click',cerrar);
  window.addEventListener('message',function(e){
    var d=e.data||{}; if(!d.aura) return;
    var caras=[document.getElementById('auraCara'),document.getElementById('auraCaraPanel')];
    if(d.aura==='hablando') caras.forEach(function(c){c&&c.classList.add('aura-habla');});
    if(d.aura==='callada') caras.forEach(function(c){c&&c.classList.remove('aura-habla');});
    if(d.aura==='cerrar') setTimeout(cerrar,600);
  });
  function poner(){ document.body.appendChild(globo); document.body.appendChild(btn); document.body.appendChild(panel);  }
  if(document.body) poner(); else document.addEventListener('DOMContentLoaded',poner);
})();
