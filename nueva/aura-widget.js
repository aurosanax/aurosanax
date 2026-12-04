/* AUROSANAX · Aura · MUÑECA INTERACTIVA 1.3 (04/12/2026) · BORRADOR
   Modo burbuja: la muñeca escucha y responde con voz en un globito, sin abrir ventana.
   «Ver más» abre la ventana completa. Mensajes guía para aprender a usarla.
   Uso: <script src="aura-widget.js" defer></script> (usa aura-base.js y aura-motor.js de la misma carpeta) */
(function(){
  if (window.__auraWidget) return; window.__auraWidget = true;
  var V='8';
  var css = ''
   +'#auraBtn{position:fixed;right:10px;bottom:86px;z-index:9998;width:78px;height:143px;border:0;padding:0;background:none;cursor:pointer;filter:drop-shadow(0 8px 16px rgba(125,31,76,.35))}'
   +'@media(min-width:961px){#auraBtn{bottom:20px;width:96px;height:176px}}'
   +'#auraBtn svg{width:100%;height:100%}'
   +'.aura-caja{position:fixed;right:92px;bottom:150px;z-index:9998;width:min(270px,calc(100vw - 110px));background:#fff;color:#2f2a2d;font:14px/1.45 Montserrat,system-ui,sans-serif;padding:12px 14px;border-radius:18px 18px 4px 18px;box-shadow:0 10px 28px rgba(125,31,76,.18);border:1px solid #f2d4e3}'
   +'@media(min-width:961px){.aura-caja{right:112px;bottom:120px}}'
   +'.aura-caja .x{position:absolute;top:4px;right:8px;border:0;background:none;color:#999;font-size:14px;cursor:pointer}'
   +'#auraGlobo{cursor:pointer}#auraGlobo b{display:block;color:#a82f68;margin-bottom:2px}#auraGlobo .aura-paso{display:block;font-size:12px;color:#6f6268;margin-top:6px}'
   +'#auraBurbuja{display:none;max-height:min(55vh,440px);overflow:auto}#auraBurbuja.abierta{display:block}'
   +'#auraBurbuja .est{display:inline-block;font:600 11px Montserrat,system-ui,sans-serif;padding:4px 9px;border-radius:999px;margin:0 22px 8px 0;background:#fff7fb;border:1px solid #f2d4e3;color:#7d1f4c}#auraBurbuja .est.oye{background:#e9f8ef;border-color:#bfe3cc;color:#1d6b3e}#auraBurbuja .est.habla{background:#f6ecff;border-color:#e0c8f5;color:#5b2a86}#auraBurbuja .est.pausa{background:#fff4e5;border-color:#f3d19c;color:#7a4b00}'
   +'#auraBurbuja .txt{margin:2px 18px 8px 0;white-space:pre-line}'
   +'#auraBurbuja .yo{font-size:12px;color:#a82f68;margin:0 18px 6px 0;font-style:italic}'
   +'#auraBurbuja .guia{font-size:12px;color:#6f6268;background:#fff7fb;border-radius:10px;padding:6px 8px;margin-top:8px}'
   +'#auraBurbuja .acc{display:flex;flex-wrap:wrap;gap:6px}'
   +'#auraBurbuja .acc a,#auraBurbuja .acc button{font:600 12px Montserrat,system-ui,sans-serif;text-decoration:none;border-radius:999px;padding:6px 10px;cursor:pointer;border:1px solid #f2d4e3;background:#fff;color:#7d1f4c}'
   +'#auraBurbuja .acc .p{background:#a82f68;color:#fff;border-color:#a82f68}'
   +'#auraBurbuja .acc .w{color:#1d7a46;border-color:#bfe3cc}'
   +'#auraBurbuja .sug{margin-top:10px;display:flex;flex-wrap:wrap;gap:6px}#auraBurbuja .sug span{width:100%;font-size:12px;color:#6f6268}#auraBurbuja .sug button{font:500 12px Montserrat,system-ui,sans-serif;text-align:left;border:1px dashed #d9a8c1;background:#fff7fb;color:#7d1f4c;border-radius:12px;padding:6px 9px;cursor:pointer}'
   +'#auraBurbuja .esc{display:flex;gap:6px;margin-top:10px}#auraBurbuja .esc input{flex:1;min-width:0;font:14px Montserrat,system-ui,sans-serif;border:1px solid #f2d4e3;border-radius:999px;padding:8px 12px;outline:none}#auraBurbuja .esc input:focus{border-color:#a82f68}#auraBurbuja .esc button{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:#a82f68;color:#fff;font-size:15px;cursor:pointer}'
   +'#auraBurbuja .libres{background:#f4fbf6;border:1px solid #cfe9d8;border-radius:12px;padding:8px 10px;margin:0 0 8px;font-size:13px;color:#1d4d33}#auraBurbuja .libres b{display:block;margin-bottom:4px}#auraBurbuja .libres .dia{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:4px 0}#auraBurbuja .libres .dia span{min-width:100%;font-size:12px;font-weight:600;color:#2f2a2d}#auraBurbuja .libres a{font:600 12px Montserrat,system-ui,sans-serif;text-decoration:none;border-radius:999px;padding:5px 9px;background:#fff;border:1px solid #9fd5b3;color:#1d6b3e}#auraBurbuja .libres small{display:block;margin-top:4px;color:#5b6b61}'
   +'#auraBurbuja.urgente{border-color:#f3b3b3;background:#fff6f6}'
   +'#auraMic{position:fixed;right:24px;bottom:236px;z-index:9999;width:52px;height:52px;border-radius:50%;border:0;display:none;align-items:center;justify-content:center;font-size:22px;cursor:pointer;color:#fff;background:radial-gradient(circle at 35% 30%,#c83d82,#7d1f4c);box-shadow:0 6px 16px rgba(168,47,104,.4),0 0 0 3px #fff,0 0 0 5px #c9a24f}'
   +'@media(min-width:961px){#auraMic{bottom:200px;right:32px}}'
   +'#auraMic.visible{display:flex}#auraMic.oye{background:radial-gradient(circle at 35% 30%,#34c172,#1d7a46);animation:auraPulso 1.2s infinite}#auraMic.pausa{filter:grayscale(.55)}'
   +'@keyframes auraPulso{0%{box-shadow:0 0 0 3px #fff,0 0 0 5px #c9a24f,0 0 0 5px rgba(52,193,114,.5)}100%{box-shadow:0 0 0 3px #fff,0 0 0 5px #c9a24f,0 0 0 22px rgba(52,193,114,0)}}'
   +'#auraEstado{position:fixed;right:84px;bottom:246px;z-index:9999;display:none;font:600 11px Montserrat,system-ui,sans-serif;padding:5px 9px;border-radius:999px;background:#fff;border:1px solid #f2d4e3;color:#7d1f4c;box-shadow:0 4px 12px rgba(0,0,0,.08);max-width:calc(100vw - 100px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
   +'@media(min-width:961px){#auraEstado{bottom:212px;right:92px}}'
   +'#auraEstado.visible{display:block}#auraEstado.oye{background:#e9f8ef;border-color:#bfe3cc;color:#1d6b3e}#auraEstado.habla{background:#f6ecff;border-color:#e0c8f5;color:#5b2a86}#auraEstado.pausa{background:#fff4e5;border-color:#f3d19c;color:#7a4b00}'
   +'#auraPanel{position:fixed;inset:auto 12px 12px auto;z-index:10000;width:min(420px,calc(100vw - 24px));height:min(640px,calc(100vh - 24px));background:#fff;border-radius:22px;box-shadow:0 20px 60px rgba(0,0,0,.25);overflow:hidden;display:none;flex-direction:column;border:1px solid #f2d4e3}'
   +'#auraPanel.abierto{display:flex}'
   +'#auraPanel .tope{display:flex;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(135deg,#7d1f4c,#c83d82);color:#fff;font:600 14px Montserrat,system-ui,sans-serif}'
   +'#auraPanel .tope svg{width:38px;height:38px;flex:none}'
   +'#auraPanel .tope button{margin-left:auto;background:rgba(255,255,255,.2);color:#fff;border:0;border-radius:10px;font-size:18px;width:34px;height:34px;cursor:pointer}'
   +'#auraPanel iframe{flex:1;border:0;width:100%}'
   +'.aura-ojo{animation:auraParpadeo 4s infinite;transform-origin:center}'
   +'@keyframes auraParpadeo{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}'
   +'svg.aura-habla .aura-boca{animation:auraBoca .25s infinite alternate}'
   +'@keyframes auraBoca{from{ry:1.4}to{ry:4.5}}'
   +'#auraBtn .aura-cuerpo{animation:auraFlota 3s ease-in-out infinite}'
   +'@keyframes auraFlota{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}'
   +'#auraBtn.aura-habla .aura-cuerpo{animation:auraBaile .6s ease-in-out infinite}'
   +'@keyframes auraBaile{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-4px) rotate(-2deg)}75%{transform:translateY(-4px) rotate(2deg)}}'
   +'.aura-brazo{transform-origin:82px 72px;animation:auraSaludo 6s ease-in-out infinite}'
   +'#auraBtn.aura-oye .aura-brazo{animation:none;transform:rotate(-30deg)}'
   +'@keyframes auraSaludo{0%,60%,100%{transform:rotate(0)}66%{transform:rotate(-14deg)}72%{transform:rotate(10deg)}78%{transform:rotate(-14deg)}84%{transform:rotate(10deg)}}'
   +'@media(prefers-reduced-motion:reduce){.aura-ojo,#auraBtn .aura-cuerpo,svg.aura-habla .aura-boca,.aura-brazo,#auraMic.oye{animation:none}}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  /* ---------- dibujo propio ---------- */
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
   +'<svg viewBox="0 0 120 220" aria-hidden="true" id="'+id+'">'
   +'<ellipse cx="60" cy="214" rx="30" ry="5" fill="#7d1f4c" opacity=".18"/><g class="aura-cuerpo">'
   +'<rect x="49" y="150" width="9" height="52" rx="4" fill="#c83d82"/><rect x="62" y="150" width="9" height="52" rx="4" fill="#c83d82"/>'
   +'<path d="M45 200h15v8H43c0-4 1-8 2-8z" fill="#fff" stroke="#e7c98f" stroke-width="1.5"/><path d="M60 200h15c1 0 2 4 2 8H60z" fill="#fff" stroke="#e7c98f" stroke-width="1.5"/>'
   +'<path d="M44 66h32l6 52H38z" fill="#c83d82"/>'
   +'<path d="M36 66c6-5 14-7 24-7s18 2 24 7l8 90H28z" fill="#fff" stroke="#f2c8dc" stroke-width="2"/>'
   +'<path d="M52 62l8 16 8-16" fill="#c83d82"/><path d="M60 78v74" stroke="#f2c8dc" stroke-width="1.5"/>'
   +'<rect x="68" y="98" width="12" height="10" rx="2" fill="none" stroke="#f2c8dc" stroke-width="1.5"/><circle cx="72" cy="86" r="3" fill="#c9a24f"/>'
   +'<path d="M50 66c-4 14-2 26 6 30 6 3 10-2 10-8" fill="none" stroke="#7d1f4c" stroke-width="2" stroke-linecap="round"/><circle cx="66" cy="88" r="3" fill="#7d1f4c"/>'
   +'<path d="M38 72c-6 14-8 30-6 46" stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M38 72c-6 14-8 30-6 46" stroke="#f2c8dc" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="32" cy="121" r="5" fill="#f3c9a8"/>'
   +'<g class="aura-brazo"><path d="M82 72c10-4 16-14 18-28" stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M82 72c10-4 16-14 18-28" stroke="#f2c8dc" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="100" cy="40" r="5.5" fill="#f3c9a8"/></g>'
   +'<rect x="56" y="54" width="8" height="10" fill="#f3c9a8"/>'+cara()+'</g></svg>'; }
  function carita(){ return '<svg viewBox="36 12 48 48" aria-hidden="true"><circle cx="60" cy="36" r="24" fill="#fff"/>'+cara()+'</svg>'; }

  /* ---------- elementos ---------- */
  function el(tag,id,cls){ var e=document.createElement(tag); if(id) e.id=id; if(cls) e.className=cls; return e; }
  var btn=el('button','auraBtn'); btn.type='button'; btn.setAttribute('aria-label','Hablar con Aura, la asistente de AUROSANAX'); btn.innerHTML=muneca('auraCara');
  var globo=el('div','auraGlobo','aura-caja');
  var burbuja=el('div','auraBurbuja','aura-caja'); burbuja.setAttribute('aria-live','polite');
  var micB=el('button','auraMic'); micB.type='button'; micB.textContent='🎤'; micB.setAttribute('aria-label','Micrófono de Aura');
  var estadoB=el('div','auraEstado');
  var panel=el('div','auraPanel'); panel.setAttribute('role','dialog');
  panel.innerHTML='<div class="tope">'+carita()+'<span>Aura · tu asistente</span><button type="button" aria-label="Cerrar">✕</button></div>';

  /* ---------- mensajes guía (antes de tocarla) ---------- */
  var PASOS=[
    ['👋 ¡Hola! Soy Aura','Tócame <u>una vez</u> y háblame con tu voz 🎤'],
    ['💡 Puedes preguntarme','«¿Dónde están ubicados?» o «¿Cómo agendo una cita?»'],
    ['🤰 ¿Estás embarazada?','Pregúntame: «¿Cuánto dura la recuperación de una cesárea?»'],
    ['✕ Para terminar','Solo di: «Gracias Aura, nada más»']];
  /* según la página: ejemplos y sugerencias del tema */
  var PAG={
    'obstetricia':['🤰 Estás en Embarazo','«¿Cuánto dura la recuperación de una cesárea?» o «¿Qué vitaminas tomo?»',['cesarea-recuperacion','control-prenatal','vitaminas-embarazo']],
    'ginecologia':['🌸 Estás en Ginecología','«¿Cada cuánto me hago el Papanicolaou?» o «Tengo flujo raro»',['papanicolaou','chequeo','anticonceptivos']],
    'menopausia-hormonal':['🌿 Estás en Menopausia','«Tengo calores y sudores» o «¿La terapia hormonal es segura?»',['menopausia','terapia-hormonal','sequedad']],
    'estetica-funcional':['✨ Estás en Estética íntima','«¿Qué es el láser íntimo?» o «Se me escapa la orina»',['laser-intimo','incontinencia','laser-sesiones']],
    'labioplastia':['✨ Estás en Labioplastia','«¿Cómo es la labioplastia?» o «¿Cuánto dura la recuperación?»',['labioplastia','laser-intimo','precio']],
    'regenerativa':['🧬 Estás en Medicina regenerativa','«¿Qué es el plasma rico en plaquetas?»',['prp','capilar','ozono']],
    'ortomolecular':['💧 Estás en Ortomolecular','«¿Para qué sirve la sueroterapia?»',['sueroterapia','nutricion','ozono']],
    'vacunacion-vph':['💉 Estás en Vacuna VPH','«¿A qué edad se pone la vacuna?» o «¿Qué es el VPH?»',['vacuna-vph','vph','papanicolaou']],
    'nutricion-pediatria':['🍎 Estás en Nutrición y Pediatría','«¿Atienden niños?» o «Quiero una dieta»',['pediatria','nutricion','vacunas-ninos']],
    'nosotros':['👩‍⚕️ Conoce a la doctora','«¿Quién es la doctora?» o «¿Dónde están ubicados?»',['doctora','ubicacion','servicios']]
  };
  var pagina=(location.pathname.split('/').pop()||'index').replace(/\.html$/,''), CTX=PAG[pagina]||null;
  if(CTX) PASOS.splice(1,1,[CTX[0],'Pregúntame, por ejemplo: '+CTX[1]]);
  var paso=0, rotar=null;
  function pintarGlobo(){ var p=PASOS[paso%PASOS.length]; globo.innerHTML='<button class="x" type="button" aria-label="Ocultar">✕</button><b>'+p[0]+'</b>'+p[1]+'<span class="aura-paso">'+(paso%PASOS.length+1)+' de '+PASOS.length+' · toca aquí para empezar</span>'; }
  pintarGlobo(); rotar=setInterval(function(){ paso++; pintarGlobo(); }, 6000);

  /* ---------- motor (se carga al primer toque) ---------- */
  var M=null, cargando=null;
  function cargar(src){ return new Promise(function(ok,mal){ var s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=mal; document.head.appendChild(s); }); }
  function motor(){ if(M) return Promise.resolve(M); if(!cargando) cargando=cargar('aura-base.js?v='+V).then(function(){ return cargar('aura-motor.js?v='+V); }).then(function(){ return cargar('aura-horarios.js?v='+V).catch(function(){}); }).then(function(){ M=window.AuraMotor(window.AURA_BASE,window.AURA_URGENCIA,window.AURA_SINONIMOS); return M; }); return cargando; }

  /* ---------- voz ---------- */
  var synth=window.speechSynthesis, voz=null;
  function elegirVoz(){ var vs=synth?synth.getVoices():[]; voz=vs.find(function(v){return /es[-_](EC|US|MX|419|CO)/i.test(v.lang)&&/female|mujer|paulina|helena|sabina|monica|google español de estados/i.test(v.name);})||vs.find(function(v){return /es[-_](EC|US|MX|419|CO)/i.test(v.lang);})||vs.find(function(v){return /^es/i.test(v.lang);})||null; }
  if(synth){ elegirVoz(); synth.onvoiceschanged=elegirVoz; }
  var vig=null;
  function hablando(si){ [document.getElementById('auraCara'),btn].forEach(function(c){ c&&c.classList.toggle('aura-habla',si); }); }
  function hablar(t,luego){
    if(!synth){ if(luego) luego(); return; }
    try{ synth.cancel(); var u=new SpeechSynthesisUtterance(t.replace(/[🌸👋💡🤰✕🎤📅💬📍🟢⏸️🔊✅]/g,'')); u.lang=voz?voz.lang:'es-US'; if(voz) u.voice=voz; u.rate=1; u.pitch=1.05;
      var hecho=false; var fin=function(){ if(hecho) return; hecho=true; clearInterval(vig); hablando(false); if(luego) luego(); };
      u.onstart=function(){ hablando(true); estado('habla','🔊 Aura está hablando'); }; u.onend=fin; u.onerror=fin; synth.speak(u);
      setTimeout(function(){ clearInterval(vig); var q=0; vig=setInterval(function(){ if(!synth.speaking){ if(++q>=2) fin(); } else q=0; },300); },700);
    }catch(e){ hablando(false); if(luego) luego(); }
  }
  var RS=window.SpeechRecognition||window.webkitSpeechRecognition, rec=null, oyendo=false, conversando=false, oyo=false, avisoPausa=false;
  if(RS){ rec=new RS(); rec.lang='es-EC'; rec.interimResults=true;
    rec.onresult=function(e){ oyo=true; var r=e.results[e.results.length-1]; estado('oye','🟢 «'+r[0].transcript.slice(-30)+'»'); if(r.isFinal){ try{rec.stop();}catch(_){} preguntar(r[0].transcript,true); } };
    rec.onend=function(){ oyendo=false; micB.classList.remove('oye'); btn.classList.remove('aura-oye'); if(conversando && !oyo && !(synth&&synth.speaking)){ conversando=false; pausa(); } oyo=false; };
    rec.onerror=function(e){ conversando=false; pausa(e.error==='not-allowed'?'🔒 Necesito permiso del micrófono':null); };
  }
  var estAct=['','']; function estado(cls,txt){ estAct=[cls||'',txt]; var e=burbuja.querySelector('.est'); if(e){ e.className='est '+estAct[0]; e.textContent=txt; } }
  function escuchar(){ if(!rec||oyendo) return; try{ if(synth) synth.cancel(); rec.start(); oyendo=true; micB.classList.add('oye'); micB.classList.remove('pausa'); btn.classList.add('aura-oye'); estado('oye','🟢 Te escucho… habla'); }catch(e){} }
  function pausa(txt){ micB.classList.add('pausa'); micB.classList.remove('oye'); estado('pausa', txt||'⏸️ En pausa · toca 🎤');
    if(!avisoPausa && !txt){ avisoPausa=true; mostrar('⏸️ Dejé de escucharte porque hubo un silencio. Toca el botón 🎤 que está sobre mí para seguir.', null, true); } }

  /* ---------- burbuja ---------- */
  var WA='https://wa.me/593984567660?text=', MAPA='https://www.google.com/maps/search/?api=1&query=-2.1562765,-79.8921168';
  var ultima='';
  function esc(t){ return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  var TILDES={cesarea:'cesárea',ecografia:'ecografía',bebe:'bebé',estan:'están',atencion:'atención',numero:'número',telefono:'teléfono',linea:'línea',acompanada:'acompañada',planificacion:'planificación',despues:'después',ginecologico:'ginecológico',picazon:'picazón',infeccion:'infección',menstruacion:'menstruación',transmision:'transmisión',mamografia:'mamografía',laser:'láser',intimo:'íntimo',caida:'caída',nutricion:'nutrición',pediatria:'pediatría',quien:'quién',recuperacion:'recuperación',operacion:'operación',acido:'ácido',folico:'fólico',alimentacion:'alimentación',nauseas:'náuseas',vomitos:'vómitos',avion:'avión',raquidea:'raquídea',clinica:'clínica',depresion:'depresión',ovario:'ovario',vph:'VPH',diu:'DIU',prp:'PRP'};
  var PREG={puedo:'puedo',es:'es',tengo:'tengo',estoy:'estoy',aceptan:'aceptan',mis:'mis',hay:'hay',que:'qué',como:'cómo',cuanto:'cuánto',cuanta:'cuánta',cuantas:'cuántas',cuantos:'cuántos',cuando:'cuándo',donde:'dónde',cual:'cuál'};
  function bonito(t){ var w=String(t).split(' ').map(function(x,i){ return (i===0&&PREG[x])||TILDES[x]||x; }).join(' '); w=w.charAt(0).toUpperCase()+w.slice(1); return PREG[t.split(' ')[0]]?'¿'+w+'?':w; }
  function etiqueta(id){ var b=(window.AURA_BASE||[]).find(function(x){return x.id===id;}); return bonito(b?b.p[0]:id); }
  /* sugerencias: 2 temas relacionados que aún no preguntó */
  var preguntados={}, BASICOS=['agendar','precio','ubicacion','horario','seguros','primera-consulta'];
  function sugerir(r){
    var B=window.AURA_BASE||[]; if(r&&r.id) preguntados[r.id]=1;
    var lista=(!r&&CTX)?B.filter(function(b){ return CTX[2].indexOf(b.id)>=0&&!preguntados[b.id]; }):B.filter(function(b){ return r&&r.s&&r.s!=='-'&&b.s===r.s&&!preguntados[b.id]; });
    for(var i=lista.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=lista[i]; lista[i]=lista[j]; lista[j]=t; }
    lista=lista.slice(0,(!r&&CTX)?3:2);
    BASICOS.forEach(function(id){ if(lista.length<2&&!preguntados[id]){ var b=B.find(function(x){return x.id===id;}); if(b&&lista.indexOf(b)<0) lista.push(b); } });
    if(!lista.length) return '';
    return '<div class="sug"><span>💡 También puedes preguntarme:</span>'+lista.map(function(b){ return '<button type="button" data-sug="'+esc(bonito(b.p[0]))+'">'+esc(bonito(b.p[0]))+'</button>'; }).join('')+'</div>';
  }
  function mostrar(texto, opciones, esGuia, urgente, extra, fin){
    burbuja.className='aura-caja abierta'+(urgente?' urgente':'');
    var h='<button class="x" type="button" aria-label="Terminar">✕</button><div class="est '+estAct[0]+'">'+esc(estAct[1]||'🎤 Aura')+'</div>';
    if(ultima && !esGuia) h+='<div class="yo">Tú: «'+esc(ultima)+'»</div>';
    h+='<div class="txt">'+esc(texto)+'</div>';
    if(opciones) h+='<div class="acc">'+opciones+'</div>';
    if(extra) h+=extra;
    if(!urgente && !fin) h+='<form class="esc"><input type="text" placeholder="✍️ O escríbeme aquí…" aria-label="Escribe tu pregunta" enterkeyhint="send"><button type="submit" aria-label="Enviar">➤</button></form>';
    if(!esGuia && !urgente) h+='<div class="guia">💡 Toca 🎤 para hablar o escribe abajo · «Ver más» abre todas las opciones · di «Gracias Aura, nada más» para terminar</div>';
    burbuja.innerHTML=h; burbuja.scrollTop=0;
    burbuja.querySelector('.x').onclick=function(){ terminar(false); };
    [].forEach.call(burbuja.querySelectorAll('[data-sug]'),function(b){ b.onclick=function(){ if(synth) synth.cancel(); preguntar(b.getAttribute('data-sug'),false); }; });
    var f=burbuja.querySelector('form.esc'); if(f){ var inp=f.querySelector('input');
      inp.onfocus=function(){ conversando=false; try{ if(oyendo) rec.stop(); }catch(_){} if(synth) synth.cancel(); estado('pausa','✍️ Escribe tu pregunta'); };
      f.onsubmit=function(e){ e.preventDefault(); var q=inp.value.trim(); if(q){ inp.value=''; preguntar(q,false); } }; }
    var vm=burbuja.querySelector('[data-mas]'); if(vm) vm.onclick=function(){ abrirPanel(ultima); };
    [].forEach.call(burbuja.querySelectorAll('[data-op]'),function(b){ b.onclick=function(){ var i=+b.getAttribute('data-op'); var d=dudas&&dudas[i]; dudas=null; if(d){ ultima=etiqueta(d.id); responder(d,false); } }; });
  }
  function botones(servicio, texto){
    var h='<a class="p" href="formulariocita.html'+(servicio?'?servicio='+encodeURIComponent(servicio):'')+'">📅 Agendar</a>';
    h+='<a class="w" target="_blank" rel="noopener" href="'+WA+encodeURIComponent('Hola, vengo de Aura en la web'+(servicio?' y quiero información de '+servicio:'')+'.')+'">💬 WhatsApp</a>';
    if(/Ágora/.test(texto)) h+='<a target="_blank" rel="noopener" href="'+MAPA+'">📍 Cómo llegar</a>';
    return h+'<button type="button" data-mas>➕ Ver más</button>';
  }

  /* ---------- conversación ---------- */
  var DESP=/(gracias|chao|adios|hasta luego).{0,20}(aura|nada mas|eso es todo|eso seria todo)|^(nada mas|eso es todo|eso seria todo|apagate|desactivate|termina(r)? la conversacion)/;
  var dudas=null;
  function preguntar(q, porVoz){
    q=String(q||'').trim(); if(!q) return; ultima=q;
    motor().then(function(M){
      var n=M.norm(q);
      if(DESP.test(n)){ terminar(true); return; }
      if(dudas){ var k=/\b(1|uno|primera|primero)\b/.test(n)?0:/\b(2|dos|segunda|segundo)\b/.test(n)?1:/\b(3|tres|tercera|tercero)\b/.test(n)?2:-1; if(k>=0&&dudas[k]){ var d=dudas[k]; dudas=null; responder(d,porVoz); return; } dudas=null; }
      var r=M.buscar(q);
      if(r&&r.dudas){ dudas=r.dudas;
        var ops=r.dudas.map(function(d,i){ return '<button type="button" data-op="'+i+'">'+(i+1)+') '+esc(etiqueta(d.id))+'</button>'; }).join('')+'<a class="w" target="_blank" rel="noopener" href="'+WA+encodeURIComponent('Hola, vengo de Aura y tengo una pregunta: '+q)+'">Ninguna: WhatsApp</a>';
        mostrar('No estoy segura de haberte entendido. ¿Quisiste decir…? Toca una opción o dime el número.', ops);
        hablar('No estoy segura de haberte entendido. ¿Quisiste decir: '+r.dudas.map(function(d,i){return (i+1)+', '+etiqueta(d.id);}).join('; ')+'?', function(){ if(conversando&&porVoz) setTimeout(escuchar,400); else pausa('⏸️ Toca 🎤 o elige una opción'); });
        return; }
      responder(r,porVoz);
    });
  }
  function responder(r, porVoz){
    var texto, servicio='', urg=false;
    if(r&&r.urgente){ urg=true; texto='Lo que me cuentas puede ser una urgencia. Por favor acude de inmediato al servicio de emergencias más cercano o llama al 911.'; }
    else if(r&&r.saludo){ texto='¡Hola! Qué gusto saludarte. Pregúntame sobre embarazo, cesárea, Papanicolaou, VPH, menopausia o nuestros servicios.'; }
    else if(r){ texto=r.r; servicio=r.s==='-'?'':r.s; }
    else texto='Esa pregunta la vemos mejor en consulta, para darte una respuesta segura. ¿Te ayudo a agendar o prefieres escribirnos por WhatsApp? También puedes preguntarme de otra forma.';
    var ops = urg ? '<a class="p" href="tel:911">📞 Llamar al 911</a><a class="w" target="_blank" rel="noopener" href="'+WA+encodeURIComponent('Hola, es una urgencia, vengo de Aura.')+'">💬 Avisar</a>'
            : (r&&(r.id==='gracias'||r.id==='adios')) ? '' : botones(servicio,texto);
    var desp=r&&(r.id==='gracias'||r.id==='adios');
    mostrar(texto, ops, false, urg, (urg||desp)?'':sugerir(r));
    if(r&&(r.id==='agendar'||r.id==='horario')) libresEnBurbuja(servicio);
    hablar(texto, function(){ if(conversando&&porVoz&&!urg) setTimeout(escuchar,400); else { conversando=false; pausa('⏸️ Toca 🎤 para otra pregunta'); } });
  }
  /* horarios libres reales (solo lectura del ERP) */
  function libresEnBurbuja(servicio){
    if(!window.AuraHorarios) return;
    var caja=document.createElement('div'); caja.className='libres'; caja.innerHTML='⏳ Buscando horarios libres…';
    var txt=burbuja.querySelector('.txt'); if(!txt) return; txt.parentNode.insertBefore(caja, txt.nextSibling);
    window.AuraHorarios.proximos(3,4).then(function(dias){
      if(!caja.isConnected) return;
      if(!dias.length){ caja.innerHTML='🗓️ Por ahora no veo horarios libres en línea. Escríbenos por WhatsApp y te buscamos un turno.'; return; }
      caja.innerHTML='<b>🗓️ Próximos horarios libres</b>'+dias.map(function(d){ return '<div class="dia"><span>'+esc(d.dia.charAt(0).toUpperCase()+d.dia.slice(1))+'</span>'+d.horas.map(function(h){
        return '<a href="formulariocita.html?'+(servicio?'servicio='+encodeURIComponent(servicio)+'&':'')+'fecha='+h.fecha+'&hora='+h.hora+'">'+h.hora+'</a>'; }).join('')+'</div>'; }).join('')+'<small>Toca una hora para agendarla</small>';
    }).catch(function(){ if(caja.isConnected) caja.innerHTML='🗓️ No pude ver los horarios en este momento. Toca «Agendar» para verlos en el calendario.'; });
  }
  function iniciar(){
    clearInterval(rotar); globo.style.display='none';
    micB.classList.add('visible'); motor();
    if(!rec){ mostrar('Para hablar conmigo abre esta web en Chrome o Safari. Mientras tanto, toca «Ver más» y escríbeme tu pregunta.', '<button type="button" data-mas>➕ Ver más</button>', true); estado('pausa','Sin micrófono en este navegador'); return; }
    var hola=function(){ mostrar('¡Hola! Soy Aura 🌸 Ya te estoy escuchando: hazme tu pregunta.\n\n🟢 Cuando el botón esté verde, habla.\n✕ Para terminar di «Gracias Aura, nada más».', null, true, false, sugerir(null)); };
    hola(); motor().then(function(){ if(!ultima) hola(); });
    conversando=true; hablar('¡Hola! Soy Aura. Ya te estoy escuchando, hazme tu pregunta.', function(){ escuchar(); });
  }
  function terminar(conVoz){
    conversando=false; dudas=null; try{ rec&&rec.stop(); }catch(_){}
    var t='Se desactivará la conversación. ¡Cuídate mucho! 🌸';
    mostrar(t+'\n\nCuando quieras volver a hablar, tócame otra vez.', null, true, false, '', true);
    var cerrarTodo=function(){ setTimeout(function(){ burbuja.className='aura-caja'; micB.className=''; estadoB.className=''; hablando(false); btn.classList.remove('aura-oye'); avisoPausa=false; ultima=''; preguntados={}; }, 1800); };
    if(conVoz) hablar(t, cerrarTodo); else { if(synth) synth.cancel(); cerrarTodo(); }
  }
  /* ventana completa (Ver más) */
  var marco=null;
  function abrirPanel(q){
    conversando=false; try{ rec&&rec.stop(); }catch(_){} if(synth) synth.cancel();
    if(marco) marco.remove(); marco=el('iframe'); marco.title='Aura'; marco.allow='microphone; autoplay';
    marco.src='asistente.html?modo=widget&v='+V+(q?'&q='+encodeURIComponent(q):''); panel.appendChild(marco);
    panel.classList.add('abierto'); burbuja.className='aura-caja'; micB.className=''; estadoB.className=''; btn.style.display='none';
  }
  function cerrarPanel(){ panel.classList.remove('abierto'); btn.style.display=''; if(marco){ marco.remove(); marco=null; } hablando(false); }
  panel.querySelector('.tope button').onclick=cerrarPanel;
  window.addEventListener('message',function(e){ var d=e.data||{}; if(d.aura==='cerrar') setTimeout(cerrarPanel,600); });

  /* toques */
  btn.onclick=function(){ if(burbuja.classList.contains('abierta')){ if(oyendo){ try{rec.stop();}catch(_){} conversando=false; } else { conversando=true; escuchar(); } } else iniciar(); };
  micB.onclick=function(){ if(oyendo){ conversando=false; try{rec.stop();}catch(_){} pausa('⏸️ Pausaste · toca 🎤'); } else { if(synth) synth.cancel(); conversando=true; escuchar(); } };
  globo.onclick=function(e){ if(e.target.classList.contains('x')){ clearInterval(rotar); globo.style.display='none'; return; } iniciar(); };

  function poner(){ [globo,burbuja,estadoB,micB,btn,panel].forEach(function(x){ document.body.appendChild(x); }); }
  if(document.body) poner(); else document.addEventListener('DOMContentLoaded',poner);
  window.__auraPrueba={preguntar:preguntar, iniciar:iniciar};
})();
