/* AUROSANAX · Aura · MUÑECA INTERACTIVA 1.4 (agendar conversando) (04/12/2026) · BORRADOR
   Modo burbuja: la muñeca escucha y responde con voz en un globito, sin abrir ventana.
   «Ver más» abre la ventana completa. Mensajes guía para aprender a usarla.
   Uso: <script src="aura-widget.js" defer></script> (usa aura-base.js y aura-motor.js de la misma carpeta) */
(function(){
  if (window.__auraWidget) return; window.__auraWidget = true;
  var V='38';
  var css = ''
   +'#auraBtn{position:fixed;right:10px;bottom:86px;z-index:9998;width:78px;height:143px;border:0;padding:0;background:none;cursor:pointer;filter:drop-shadow(0 8px 16px rgba(125,31,76,.35))}'
   +'@media(min-width:961px){#auraBtn{bottom:20px;width:96px;height:176px}}'
   +'#auraBtn svg{width:100%;height:100%}'
   +'.aura-caja{position:fixed;right:92px;bottom:150px;z-index:9998;width:min(290px,calc(100vw - 100px));background:#fff;color:#2f2a2d;font:14px/1.45 Montserrat,system-ui,sans-serif;padding:12px 14px;border-radius:18px 18px 4px 18px;box-shadow:0 10px 28px rgba(125,31,76,.18);border:1px solid #f2d4e3}'
   +'@media(min-width:961px){.aura-caja{right:112px;bottom:120px}}'
   +'.aura-caja .x{position:absolute;top:4px;right:8px;border:0;background:none;color:#999;font-size:14px;cursor:pointer}'
   +'#auraGlobo{cursor:pointer}#auraGlobo b{display:block;color:#a82f68;margin-bottom:2px}#auraGlobo .aura-paso{display:block;font-size:12px;color:#6f6268;margin-top:6px}'
   +'#auraBurbuja{display:none;max-height:min(55vh,440px);overflow:auto}#auraBurbuja.abierta{display:block}'
   +'#auraBurbuja .est{display:inline-block;font:600 11px Montserrat,system-ui,sans-serif;padding:4px 9px;border-radius:999px;margin:0 22px 8px 0;background:#fff7fb;border:1px solid #f2d4e3;color:#7d1f4c}#auraBurbuja .est.oye{background:#e9f8ef;border-color:#bfe3cc;color:#1d6b3e}#auraBurbuja .est.habla{background:#f6ecff;border-color:#e0c8f5;color:#5b2a86}#auraBurbuja .est.pausa{background:#fff4e5;border-color:#f3d19c;color:#7a4b00}'
   +'#auraBurbuja .txt{margin:2px 18px 8px 0;white-space:pre-line}'
   +'#auraBurbuja .yo{font-size:12px;color:#a82f68;margin:0 18px 6px 0;font-style:italic}'
   +'#auraBurbuja .guia{font-size:12px;color:#6f6268;background:#fff7fb;border-radius:10px;padding:6px 8px;margin-top:8px}'
   +'#auraBurbuja .acc{display:flex;flex-wrap:wrap;gap:6px}'
   +'#auraBurbuja .sino{display:flex;gap:8px;width:100%;margin:2px 0 6px}#auraBurbuja .acc .sino button{flex:1 1 0;min-height:52px;border-radius:16px;font:800 17px Montserrat,system-ui,sans-serif;padding:10px 6px}#auraBurbuja .acc .sino .si{background:linear-gradient(135deg,#1d7a46,#34c172);border:0;color:#fff;box-shadow:0 4px 12px rgba(29,122,70,.3)}#auraBurbuja .acc .sino .no{background:#fff;border:2px solid #d9a8c1;color:#7d1f4c}'
   +'#auraBurbuja .acc a,#auraBurbuja .acc button{font:600 12px Montserrat,system-ui,sans-serif;text-decoration:none;border-radius:999px;padding:6px 10px;cursor:pointer;border:1px solid #f2d4e3;background:#fff;color:#7d1f4c}'
   +'#auraBurbuja .acc button.p,#auraBurbuja .acc .p{background:#a82f68;color:#fff;border-color:#a82f68}'
   +'#auraBurbuja .acc .w{color:#1d7a46;border-color:#bfe3cc}'
   +'#auraBurbuja .sug{margin-top:10px;display:flex;flex-wrap:wrap;gap:6px}#auraBurbuja .sug span{width:100%;font-size:12px;color:#6f6268}#auraBurbuja .sug button{font:500 12px Montserrat,system-ui,sans-serif;text-align:left;border:1px dashed #d9a8c1;background:#fff7fb;color:#7d1f4c;border-radius:12px;padding:6px 9px;cursor:pointer}'
   +'#auraBurbuja .esc{display:flex;gap:6px;margin-top:10px}#auraBurbuja .esc input{flex:1;min-width:0;font:14px Montserrat,system-ui,sans-serif;border:1px solid #f2d4e3;border-radius:999px;padding:8px 12px;outline:none}#auraBurbuja .esc input:focus{border-color:#a82f68}#auraBurbuja .esc button{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:#a82f68;color:#fff;font-size:15px;cursor:pointer}'
   +'#auraBurbuja .libres{background:#f4fbf6;border:1px solid #cfe9d8;border-radius:12px;padding:8px 10px;margin:0 0 8px;font-size:13px;color:#1d4d33}#auraBurbuja .libres b{display:block;margin-bottom:4px}#auraBurbuja .libres .dia{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:4px 0}#auraBurbuja .libres .dia span{min-width:100%;font-size:12px;font-weight:600;color:#2f2a2d}#auraBurbuja .libres button,#auraBurbuja .libres a{cursor:pointer;font:600 12px Montserrat,system-ui,sans-serif;text-decoration:none;border-radius:999px;padding:5px 9px;background:#fff;border:1px solid #9fd5b3;color:#1d6b3e}#auraBurbuja .libres small{display:block;margin-top:4px;color:#5b6b61}'
   +'#auraBurbuja .libres.mes{display:flex;flex-wrap:wrap;gap:6px}#auraBurbuja .libres.mes button{background:#fff;border:1px solid #9fd5b3;color:#1d6b3e;border-radius:12px;padding:6px 9px;font:600 12px Montserrat,system-ui,sans-serif}#auraBurbuja .libres.mes small{font-weight:500;color:#5b6b61}'
   +'#auraBurbuja .hrs{margin:2px 0 8px}#auraBurbuja .hdia{background:linear-gradient(180deg,#fff,#fff7fb);border:1px solid #f2d4e3;border-radius:16px;padding:10px 10px 6px;margin-bottom:8px;box-shadow:0 4px 14px rgba(125,31,76,.07)}'
   +'#auraBurbuja .htit{font:700 13px Montserrat,system-ui,sans-serif;color:#7d1f4c;margin-bottom:6px}#auraBurbuja .hfr{margin-bottom:6px}#auraBurbuja .hfr span{display:block;font:600 11px Montserrat,system-ui,sans-serif;color:#9a7b4f;letter-spacing:.3px;margin-bottom:4px}'
   +'#auraBurbuja .hbt{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#auraBurbuja .hbt button{min-height:38px;border-radius:12px;border:1px solid #e7c98f;background:linear-gradient(180deg,#fff,#fdf3f8);color:#7d1f4c;font:700 14px Montserrat,system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 6px rgba(168,47,104,.10);transition:transform .12s}'
   +'#auraBurbuja .hbt button:active,#auraBurbuja .hbt button:hover{background:linear-gradient(135deg,#a82f68,#c83d82);color:#fff;border-color:#a82f68;transform:translateY(-1px)}#auraBurbuja .hnota{display:block;text-align:center;color:#6f6268;font-size:11px;margin-top:2px}'
   +'#auraBurbuja .cal{margin:2px 0 8px}#auraBurbuja .cmes{background:#fff;border:1px solid #f2d4e3;border-radius:16px;padding:10px;margin-bottom:8px;box-shadow:0 4px 14px rgba(125,31,76,.07)}#auraBurbuja .ctit{text-align:center;font:700 14px Montserrat,system-ui,sans-serif;color:#7d1f4c;margin-bottom:6px;letter-spacing:.5px}'
   +'#auraBurbuja .cgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}#auraBurbuja .cgrid b{text-align:center;font:700 10px Montserrat,system-ui,sans-serif;color:#9a7b4f}#auraBurbuja .cgrid i{font-style:normal;text-align:center;font:500 12px/30px Montserrat,system-ui,sans-serif;color:#c9bcc2;height:30px}#auraBurbuja .cgrid i.pas{opacity:.45}'
   +'#auraBurbuja .cgrid button{position:relative;height:30px;border-radius:10px;border:1px solid #a82f68;background:linear-gradient(135deg,#a82f68,#c83d82);color:#fff;font:700 12px Montserrat,system-ui,sans-serif;cursor:pointer;padding:0;box-shadow:0 3px 8px rgba(168,47,104,.25)}#auraBurbuja .cgrid button em{position:absolute;top:-5px;right:-4px;font:700 8px/13px Montserrat,system-ui,sans-serif;font-style:normal;min-width:13px;height:13px;border-radius:7px;background:#c9a24f;color:#fff;padding:0 2px}'
   +'#auraBurbuja .cgrid .hoy{outline:2px solid #c9a24f;outline-offset:1px}#auraBurbuja .cley{font-size:10.5px;color:#6f6268;display:flex;align-items:center;gap:4px;flex-wrap:wrap}#auraBurbuja .cley span{display:inline-block;width:10px;height:10px;border-radius:3px}#auraBurbuja .cley .p1{background:#c83d82}#auraBurbuja .cley .p2{background:#eee;border:1px solid #ddd;margin-left:6px}'
   +'#auraBurbuja .pausaAv{margin:8px 0 4px;padding:9px 10px;border-radius:12px;background:#fff4e5;border:1px solid #f3d19c;color:#7a4b00;font-size:12.5px}#auraBurbuja .pausaAv button{display:block;margin-top:6px;width:100%;border:0;border-radius:999px;padding:8px;background:linear-gradient(135deg,#1d7a46,#34c172);color:#fff;font:700 13px Montserrat,system-ui,sans-serif;cursor:pointer}'
   +'#auraBurbuja .numDict{display:block;text-align:center;font:700 22px/1.3 Montserrat,system-ui,sans-serif;letter-spacing:2px;color:#7d1f4c;background:#fff7fb;border:1px dashed #e7c98f;border-radius:12px;padding:8px 4px}#auraBurbuja .numDict i{font-style:normal;color:#d9c3cf}'
   +'#auraMic.llama{animation:auraLlama 1s ease-in-out infinite}@keyframes auraLlama{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}'
   +'#auraBurbuja .cajaD{display:flex;flex-direction:column;gap:6px;width:100%;margin:2px 0 4px}#auraBurbuja .cajaD input{width:100%;box-sizing:border-box;border:2px solid #e7c98f;border-radius:14px;padding:10px 12px;font:600 16px Montserrat,system-ui,sans-serif;color:#2f2a2d;outline:none;background:#fff}#auraBurbuja .cajaD input:focus{border-color:#a82f68;box-shadow:0 0 0 3px rgba(168,47,104,.15)}#auraBurbuja #auraNum{font:700 24px Montserrat,system-ui,sans-serif;letter-spacing:4px;text-align:center}'
   +'#auraBurbuja .cajaD .cuenta{text-align:center;font-size:12px;color:#6f6268}#auraBurbuja .cajaD button.p{width:100%;border-radius:999px;padding:10px;font-size:14px}'
   +'#auraBurbuja .tipA{margin-top:9px;padding:7px 10px;border-radius:12px;background:linear-gradient(135deg,#fff7fb,#fdf6e9);border:1px solid #f0dcc0;font:600 11.5px/1.35 Montserrat,system-ui,sans-serif;color:#7d1f4c;display:flex;align-items:center;min-height:30px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.6)}#auraBurbuja .tipI{transition:opacity .3s,transform .3s}#auraBurbuja .tipI.fuera{opacity:0;transform:translateY(4px)}'
   +'#auraBurbuja .est{display:flex!important;align-items:center;justify-content:space-between;gap:8px;width:calc(100% - 22px);box-sizing:border-box;white-space:normal;line-height:1.3}#auraBurbuja .est.pausa{background:linear-gradient(135deg,#fff4e5,#ffe9cc);border:1px solid #f3c27a;color:#7a4b00;font-weight:700;animation:auraAvisa 1.6s ease-in-out 2}'
   +'#auraBurbuja .est button{flex:none;border:0;border-radius:999px;padding:6px 10px;background:linear-gradient(135deg,#1d7a46,#34c172);color:#fff;font:700 12px Montserrat,system-ui,sans-serif;cursor:pointer;box-shadow:0 3px 8px rgba(29,122,70,.3)}@keyframes auraAvisa{0%,100%{transform:none}50%{transform:scale(1.03)}}'
   +'#auraBurbuja .cajaD.nom{display:grid;grid-template-columns:1fr 1fr;gap:6px}#auraBurbuja .cajaD.nom .cmp{display:flex;flex-direction:column;gap:2px;font:600 10.5px Montserrat,system-ui,sans-serif;color:#7d1f4c}#auraBurbuja .cajaD.nom input{font-size:14px;padding:8px 9px;border-radius:11px}#auraBurbuja .cajaD.nom .avisoNom,#auraBurbuja .cajaD.nom button{grid-column:1/-1}#auraBurbuja .avisoNom{font:600 12px/1.35 Montserrat,system-ui,sans-serif;color:#7a4b00}#auraBurbuja .avisoNom:empty{display:none}'
   +'#auraBurbuja .cajaD input::placeholder{color:#d9ccd2;font-weight:400;letter-spacing:1px}#auraBurbuja #auraNum::placeholder{letter-spacing:2px}#auraBurbuja .numDict b{color:#2f2a2d}'
   +'#auraBurbuja .cajaD .cuenta{display:flex;flex-direction:column;align-items:center;gap:2px}#auraBurbuja .cajaD .pts{letter-spacing:3px;font-size:13px}#auraBurbuja .cajaD .pts b{color:#7d1f4c}#auraBurbuja .cajaD .pts i{font-style:normal;color:#e3d6dc}'
   +'#auraBurbuja #auraMail{font:600 15px Montserrat,system-ui,sans-serif;text-transform:none}#auraBurbuja .sugMail{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}#auraBurbuja .sugMail button{border:1px solid #e7c98f;background:#fff;border-radius:999px;padding:6px 10px;font:600 12px Montserrat,system-ui,sans-serif;color:#7d1f4c;cursor:pointer}#auraBurbuja .sugMail button:first-child{background:#a82f68;color:#fff;border-color:#a82f68}'
   +'#auraBurbuja .cajaD.nom input{text-transform:uppercase}#auraBurbuja .cajaD.nom input::placeholder{text-transform:none}'
   +'#auraOido{position:fixed;right:24px;bottom:236px;z-index:10001;width:52px;height:52px;border:0;border-radius:50%;background:transparent;display:none;box-shadow:0 6px 16px rgba(168,47,104,.4)}@media(min-width:961px){#auraOido{bottom:200px;right:32px}}#auraOido.llama{animation:auraLlama 1s ease-in-out infinite}#auraOido.pista{animation:auraLlama .45s ease-in-out 4}'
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
  globo.style.display='none'; /* 1.5: sin letreros solos; Aura habla solo al tocarla */

  /* ---------- motor (se carga al primer toque) ---------- */
  var M=null, cargando=null;
  function cargar(src){ return new Promise(function(ok,mal){ var s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=mal; document.head.appendChild(s); }); }
  function motor(){ if(M) return Promise.resolve(M); if(!cargando) cargando=cargar('aura-base.js?v='+V).then(function(){ return cargar('aura-motor.js?v='+V); }).then(function(){ return cargar('aura-horarios.js?v='+V).catch(function(){}); }).then(function(){ return cargar('aura-memoria.js?v=1').catch(function(){}); }).then(function(){ M=window.AuraMotor(window.AURA_BASE,window.AURA_URGENCIA,window.AURA_SINONIMOS); return M; }); return cargando; }

  /* ---------- voz ---------- */
  cargar('aura-decir.js?v=4').catch(function(){}); /* siglas dichas de corrido, igual que en las guías */
  var IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var VOZ_IOS=!/vozios=0/.test(location.search); /* en iPhone la voz hablada cancela el micrófono: apagada salvo ?vozios=1 */
  var synth=window.speechSynthesis, voz=null;
  if(IOS&&!VOZ_IOS) synth=null; /* iPhone: no tocar la voz para no cancelar el micrófono */
  function elegirVoz(){ var vs=synth?synth.getVoices():[]; voz=vs.find(function(v){return /es[-_](EC|US|MX|419|CO)/i.test(v.lang)&&/female|mujer|paulina|helena|sabina|monica|google español de estados/i.test(v.name);})||vs.find(function(v){return /es[-_](EC|US|MX|419|CO)/i.test(v.lang);})||vs.find(function(v){return /^es/i.test(v.lang);})||null; }
  if(synth){ elegirVoz(); synth.onvoiceschanged=elegirVoz; }
  var vig=null;
  function hablando(si){ [document.getElementById('auraCara'),btn].forEach(function(c){ c&&c.classList.toggle('aura-habla',si); }); }
  function callarMic(){ if(IOS){ oyendo=false; return; } if(oyendo){ cortePropio=true; try{ rec.abort(); }catch(_){ try{ rec.stop(); }catch(__){} } oyendo=false; micB.classList.remove('oye'); btn.classList.remove('aura-oye'); } }
  function hablar(t,luego){
    callarMic(); ultimaVoz=String(t||'');
    if(IOS&&iosOcupado){ dep('voz en espera (sesión abierta)'); vozPendiente=[t,luego]; return; }
    if(IOS&&!VOZ_IOS){ hablando(true); dep('(voz apagada en iPhone)'); setTimeout(function(){ hablando(false); if(luego) luego(); },900); return; }
    if(!synth){ if(luego) luego(); return; }
    try{ synth.cancel(); var u=new SpeechSynthesisUtterance(t.replace(/[🌸👋💡🤰✕🎤📅💬📍🟢⏸️🔊✅]/g,'')); u.lang=voz?voz.lang:'es-US'; if(voz) u.voice=voz; u.rate=1; u.pitch=1.05;
      var hecho=false; var fin=function(){ if(hecho) return; hecho=true; clearInterval(vig); hablando(false); if(luego) luego(); };
      u.onstart=function(){ hablando(true); estado('habla','🔊 Aura está hablando'); }; u.onend=fin; u.onerror=fin; synth.speak(u);
      setTimeout(function(){ clearInterval(vig); var q=0; vig=setInterval(function(){ if(!synth.speaking){ if(++q>=2) fin(); } else q=0; },300); },700);
    }catch(e){ hablando(false); if(luego) luego(); }
  }
  var reintento=0, RS=window.SpeechRecognition||window.webkitSpeechRecognition, rec=null, oyendo=false, conversando=false, oyo=false, avisoPausa=false;
  /* modo diagnóstico: agrega ?depurar=1 a la dirección para ver qué hace el micrófono */
  var DEP=/depurar=1/.test(location.search), depBox=null;
  function dep(m){ if(!DEP) return; if(!depBox){ depBox=document.createElement('div'); depBox.setAttribute('style','position:fixed;left:6px;top:40px;z-index:100000;max-width:62vw;max-height:40vh;overflow:auto;background:rgba(20,16,18,.88);color:#c8f5d6;font:11px/1.35 ui-monospace,Menlo,monospace;padding:6px 8px;border-radius:10px;white-space:pre-wrap;pointer-events:none'); document.body.appendChild(depBox); } depBox.textContent+=(new Date().toTimeString().slice(3,8))+' '+m+'\n'; depBox.scrollTop=1e9; }
  var abortPropio=false, iosFallos=0, tecladoIOS=false;
  var tFinIOS=null, yaFinal=false, vigIOS=null, ultParcial='', tCambio=0, tVoz=0, recLang=IOS?'es-MX':'es-EC';
  var sesSil=0, cortePropio=false;
  /* voz baja (Android): Aura avisa una vez «acércate un poco» y vuelve a escuchar, así espera más antes de apagar */
  function avisoBajo(conVoz){ var m='🔉 No te escuché bien. Acércate un poco al teléfono y vuelve a decirme'+(pendiente()?' '+pendiente():'')+'.';
    if(conVoz){ hablar('No te escuché bien. Acércate un poco al teléfono y vuelve a decirme.', function(){ if(conversando) setTimeout(function(){ if(conversando&&!oyendo){ escuchar(); estado('oye','🔉 Te escucho… acércate un poco al teléfono'); } },300); }); estado('habla',m); return; }
    setTimeout(function(){ if(conversando&&!oyendo){ escuchar(); estado('oye','🔉 Sigo escuchando… acércate un poco al teléfono'); } },250); }
  function armarRec(){ if(rec){ var viejo=rec; try{ viejo.onend=viejo.onresult=viejo.onerror=viejo.onstart=null; if(oyendo) viejo.abort(); }catch(_){} }
    var yo=rec=new RS(); rec.lang=recLang; rec.interimResults=true; rec.continuous=false;
    rec.maxAlternatives=5; dep('micrófono nuevo ('+recLang+')'); abortPropio=false;
    ['abort','stop'].forEach(function(m){ var orig=rec[m].bind(rec); rec[m]=function(){ abortPropio=true; var st=String((new Error()).stack||'').split('\n').slice(1,3).map(function(x){ return x.replace(/@.*|\s+at\s+|\(.*\)/g,'').trim(); }).join('<'); dep('⚠ '+m+' pedido por Aura: '+st); return orig(); }; });
    function cerrarFrase(t){ clearInterval(vigIOS); vigIOS=null; if(yaFinal||!t) return; yaFinal=true; try{ rec.abort(); }catch(_){ try{ rec.stop(); }catch(__){} } oyendo=false; preguntar(t,true); }
    rec.onstart=function(){ if(yo!==rec) return; cortePropio=false; dep('▶ escuchando'); yaFinal=false; ultParcial=''; tCambio=0; tVoz=0;
      /* iPhone: Safari a veces nunca marca la frase como «final» y repite el mismo texto sin parar.
         Si el texto no cambia en 1,2 s (o pasan 10 s hablando), se da por terminada la frase. */
      if(IOS){ clearInterval(vigIOS); vigIOS=setInterval(function(){ if(!ultParcial||yaFinal) return; var ahora=Date.now(); if(ahora-tCambio>1200||ahora-tVoz>10000) cerrarFrase(ultParcial); },250); } };
    rec.onresult=function(e){ if(yo!==rec) return; oyo=true; var r=e.results[e.results.length-1]; dep((r.isFinal?'✔ final: ':'… ')+r[0].transcript.slice(-40));
      if(yaFinal) return;
      if(IOS&&!r.isFinal){ var trans=mejorAlternativa(r); if(trans!==ultParcial){ ultParcial=trans; tCambio=Date.now(); if(!tVoz) tVoz=tCambio; } }
      if(r.isFinal){ clearInterval(vigIOS); yaFinal=true; }
      if(typeof agenda!=='undefined'&&agenda&&agenda.paso==='datos'&&(agenda.dpaso==='cedula'||agenda.dpaso==='cel')&&!(agenda.datos&&agenda.datos.conf)){ var dg=((agenda.datos&&agenda.datos.buf)||'')+aDigitos(r[0].transcript); estado('oye','🟢 Oigo: '+(dg||'…')+'  ('+Math.min(dg.length,10)+' de 10)'); var pt=burbuja.querySelector('#auraPts'); if(pt) pt.innerHTML=puntos(Math.min(dg.length,10)); }
      else estado('oye','🟢 «'+r[0].transcript.slice(-30)+'»'); if(r.isFinal){ try{rec.stop();}catch(_){} preguntar(mejorAlternativa(r),true); } };
    rec.onend=function(){ if(yo!==rec) return; sesSil++; dep('■ fin'); if(IOS&&!yaFinal&&ultParcial){ cerrarFrase(ultParcial); return; } clearInterval(vigIOS); oyendo=false; micB.classList.remove('oye'); btn.classList.remove('aura-oye');
      if(conversando && !oyo && !cortePropio && !(synth&&synth.speaking)){ var tope=!pendiente()?1:(typeof agenda!=='undefined'&&agenda&&agenda.paso==='datos')?3:2;
        if(!IOS && reintento<tope){ reintento++; oyo=false; avisoBajo(reintento===1); return; } conversando=false; pausa(null,true); }
      if(oyo) reintento=0; oyo=false;
      setTimeout(function(){ if(!oyendo && !(synth&&synth.speaking) && burbuja.classList.contains('abierta') && estAct[0]==='oye'){ var pe=pendiente(); estado('pausa', pe?'🎤 Micrófono apagado · toca «Hablar» y dime '+pe:'🎤 Micrófono apagado · toca «Hablar» para seguir'); micB.classList.add('pausa','llama'); } },700); };
    rec.onerror=function(e){ if(yo!==rec) return; dep('✖ error: '+e.error); clearTimeout(tFinIOS); clearInterval(vigIOS); oyendo=false; if(e.error==='language-not-supported'&&recLang!=='es-US'){ recLang=recLang==='es-EC'?'es-MX':'es-US'; }
      /* silencio o voz muy baja: no se apaga de una vez; el «fin» decide si vuelve a escuchar */
      if(e.error==='no-speech'&&!IOS&&conversando){ var ses=++sesSil; setTimeout(function(){ if(ses===sesSil&&conversando&&!oyendo&&yo===rec) yo.onend&&yo.onend(); },900); return; }
      conversando=false;
      if(e.error==='no-speech'){ pausa(null,true); return; }
      if(e.error==='aborted'){ if(IOS&&ultParcial&&!yaFinal){ cerrarFrase(ultParcial); return; }
        if(IOS&&!abortPropio&&!ultParcial){ iosFallos++; tecladoIOS=true; dep('el iPhone cerró el micrófono solo → dictado del teclado'); avisoTeclado(); }
        return; }
      pausa(e.error==='not-allowed'||e.error==='service-not-allowed'?(IOS?'🔒 Permite el micrófono y activa Siri (Configuración › Siri), o escríbeme':'🔒 Necesito permiso del micrófono'):'⚠️ El micrófono falló ('+e.error+'). Toca «Hablar» otra vez o escríbeme'); };
  }
  if(RS){ if(IOS) rec={ios:true,start:function(){},stop:function(){},abort:function(){}}; else armarRec(); }
  var estAct=['','']; function estHTML(){ var c=estAct[0], t=estAct[1]||'🎤 Aura'; return esc(t)+(c==='pausa'&&rec?'<button type="button" data-continuar>🎤 Hablar</button>':''); }
  function estado(cls,txt){ estAct=[cls||'',txt]; var e=burbuja.querySelector('.est'); if(e){ e.className='est '+estAct[0]; e.innerHTML=estHTML(); } }
  function escucharAuto(){ if(IOS){ if(!RS||iosOcupado||iosAutoFallo>=2){ conversando=false; pausa('🎤 Toca «Hablar» para responderme'); return; } conversando=true; estado('oye','🎤 Preparándome para escucharte…'); setTimeout(arrancarIOS,400); return; } escuchar(); }
  function arrancar(){ if(IOS) armarRec(); rec.start(); }
  function escuchar(){ if(IOS){ escucharIOS(); return; } if(!rec) return; if(oyendo&&!IOS) return;
    if(!IOS&&synth&&synth.speaking){ synth.cancel(); hablando(false); }
    try{ arrancar(); dep('pidiendo micrófono'); }catch(e1){ dep('no arrancó: '+e1.message); try{ armarRec(); rec.start(); }catch(e2){ dep('tampoco: '+e2.message); oyendo=false; pausa('⚠️ No pude abrir el micrófono. Toca «Hablar» otra vez o escríbeme'); return; } }
    try{ oyendo=true; micB.classList.remove('llama'); var av=burbuja.querySelector('.pausaAv'); if(av) av.remove(); micB.classList.add('oye'); micB.classList.remove('pausa'); btn.classList.add('aura-oye'); estado('oye','🟢 Te escucho… habla'); }catch(e){} }
  /* iPhone: dictado con el micrófono del teclado (el de Apple, que sí aguanta pausas) */
  function campoEscribir(){ return burbuja.querySelector('#auraNum')||burbuja.querySelector('#auraMail')||[].filter.call(burbuja.querySelectorAll('.cajaD.nom input'),function(i){ return !i.value; })[0]||burbuja.querySelector('.cajaD.nom input')||burbuja.querySelector('form.esc input'); }
  function avisoTeclado(){ micB.classList.remove('oye','llama'); estado('pausa','🎙️ Usa el micrófono del teclado');
    var av=burbuja.querySelector('.pausaAv'); if(!av){ av=document.createElement('div'); av.className='pausaAv'; var f=burbuja.querySelector('form.esc')||burbuja.querySelector('.cajaD'); if(f&&f.parentNode) f.parentNode.insertBefore(av,f); else burbuja.appendChild(av); }
    av.innerHTML='📱 En este iPhone el micrófono de la página no funciona bien. <b>Usa el dictado del teclado</b>, que sí aguanta pausas:<br>1️⃣ Toca el botón de abajo<br>2️⃣ En el teclado toca el <b>🎙️ micrófono</b> y habla<br>3️⃣ Toca <b>➤ enviar</b><button type="button" data-teclado-ios>⌨️🎙️ Dictar con el teclado</button>';
    av.scrollIntoView({block:'nearest'}); }
  burbuja.addEventListener('click',function(e){ if(e.target.closest('[data-teclado-ios]')){ var c=campoEscribir(); if(c){ c.focus(); try{ c.scrollIntoView({block:'center'}); }catch(_){} } } });
  /* ===== iPhone: el micrófono es una mini página (aura-oido.html) que se vuelve a cargar después de cada frase.
     Safari solo escucha bien el primer dictado de cada página (WebKit bug 321436). ===== */
  var oido=null, altIOS=[];
  function recargarOido(){ if(!oido) return; oido.src='aura-oido.html?v='+V+'&lang=es-MX&t='+Date.now(); }
  function ponerOido(){ if(!IOS||!RS||oido) return; oido=document.createElement('iframe'); oido.id='auraOido'; oido.title='Micrófono de Aura'; oido.setAttribute('allow','microphone'); oido.setAttribute('scrolling','no'); document.body.appendChild(oido); recargarOido();
    var sync=function(){ oido.style.display=micB.classList.contains('visible')?'block':'none'; oido.classList.toggle('llama',micB.classList.contains('llama')); };
    new MutationObserver(sync).observe(micB,{attributes:true,attributeFilter:['class']}); sync(); }
  function pistaMicIOS(){ if(!oido) return; oido.classList.remove('pista'); void oido.offsetWidth; oido.classList.add('pista'); estado('pausa','👉 Toca el botón redondo 🎤 y habla'); }
  window.addEventListener('message',function(e){ var d=e.data||{}; if(d.aura!=='oido'||e.origin!==location.origin) return; dep('oído: '+d.tipo+(d.texto?' «'+String(d.texto).slice(-30)+'»':'')+(d.error?' '+d.error:'')+(d.motivo?' '+d.motivo:''));
    if(d.tipo==='pidiendo'||d.tipo==='inicio'){ if(synth&&synth.speaking){ synth.cancel(); hablando(false); } conversando=true; oyendo=true; ultParcial=''; micB.classList.remove('llama','pausa'); var av=burbuja.querySelector('.pausaAv'); if(av) av.remove(); if(d.tipo==='inicio') estado('oye','🟢 Te escucho… habla'); return; }
    if(d.tipo==='parcial'||d.tipo==='casi'){ altIOS=d.alternativas||[d.texto];
      if(typeof agenda!=='undefined'&&agenda&&agenda.paso==='datos'&&(agenda.dpaso==='cedula'||agenda.dpaso==='cel')&&!(agenda.datos&&agenda.datos.conf)){ var dg=((agenda.datos&&agenda.datos.buf)||'')+aDigitos(d.texto); estado('oye','🟢 Oigo: '+(dg||'…')+'  ('+Math.min(dg.length,10)+' de 10)'); var pt=burbuja.querySelector('#auraPts'); if(pt) pt.innerHTML=puntos(Math.min(dg.length,10)); }
      else estado('oye','🟢 «'+String(d.texto).slice(-30)+'»'); return; }
    if(d.tipo==='final'){ oyendo=false; recargarOido(); var r=(altIOS.length?altIOS:[d.texto]).map(function(t){ return {transcript:t}; }); if(r[0].transcript!==d.texto) r.unshift({transcript:d.texto}); altIOS=[]; preguntar(mejorAlternativa(r),true); return; }
    if(d.tipo==='nada'){ oyendo=false; recargarOido(); conversando=false;
      if(/not-allowed|service-not-allowed/.test(d.motivo)) pausa('🔒 Permite el micrófono y activa Siri (Configuración › Siri), o escríbeme');
      else pausa('🎤 No alcancé a escucharte. Toca el botón redondo 🎤 y habla enseguida'); return; }
    if(d.tipo==='sin'){ avisoTeclado(); } });
  /* ===== iPhone (WebKit bug 321436): receta que funciona en Safari 26/27 =====
     · reconocedor NUEVO en cada intento, continuous=false
     · decir una frase corta con la voz y empezar a escuchar ~0,4 s después de que termina
     · NUNCA cortar la sesión con stop()/abort(): una sesión cortada deja sordo al iPhone hasta cerrar Safari
     · el siguiente intento solo empieza cuando el anterior terminó solo («end») */
  var iosAutoFallo=0, iosOcupado=false, iosEsperando=false, vozPendiente=null, iosSesion=0;
  function escucharIOS(){
    if(!RS){ avisoTeclado(); return; }
    if(iosOcupado){ iosEsperando=true; estado('oye','⏳ Un segundo… termino de escucharte'); return; }
    conversando=true; estado('oye','🎤 Preparándome para escucharte…'); micB.classList.remove('llama','pausa');
    var av=burbuja.querySelector('.pausaAv'); if(av) av.remove();
    var yaEmpezo=false, empezar=function(){ if(yaEmpezo) return; yaEmpezo=true; setTimeout(arrancarIOS,400); };
    if(synth&&VOZ_IOS){ try{ synth.cancel(); var u=new SpeechSynthesisUtterance('Te escucho'); u.lang=voz?voz.lang:'es-MX'; if(voz) u.voice=voz; u.rate=1.05;
        u.onend=empezar; u.onerror=empezar; synth.speak(u); dep('voz: «Te escucho»'); setTimeout(empezar,2500); }catch(e){ empezar(); } }
    else empezar();
  }
  function arrancarIOS(){
    var mia=++iosSesion, r, ult='', tCambio=0, procesado=false, oyoAlgo=false, vig=null;
    try{ r=new RS(); }catch(e){ dep('no se pudo crear: '+e.message); avisoTeclado(); return; }
    r.lang='es-MX'; r.continuous=false; r.interimResults=true; r.maxAlternatives=3;
    function procesar(t,alts){ if(procesado||!t) return; procesado=true; iosAutoFallo=0; clearInterval(vig); var arr=(alts&&alts.length?alts:[t]).map(function(x){ return {transcript:x}; }); dep('✔ entendido: «'+t+'»'); preguntar(mejorAlternativa(arr),true); }
    var altsUlt=[];
    r.onstart=function(){ iosOcupado=true; oyendo=true; dep('▶ escuchando (iPhone)'); estado('oye','🟢 Te escucho… habla'); micB.classList.add('oye'); btn.classList.add('aura-oye');
      vig=setInterval(function(){ if(!procesado&&ult&&Date.now()-tCambio>1200) procesar(ult,altsUlt); },250); };
    r.onaudiostart=function(){ dep('🎙 entra sonido'); };
    r.onspeechstart=function(){ dep('🗣 detectó voz'); };
    r.onresult=function(e){ if(mia!==iosSesion) return; oyoAlgo=true; var res=e.results[e.results.length-1], alts=[]; for(var i=0;i<res.length;i++) alts.push(res[i].transcript);
      if(procesado) return; var t=alts[0]; if(t!==ult){ ult=t; tCambio=Date.now(); altsUlt=alts; }
      if(typeof agenda!=='undefined'&&agenda&&agenda.paso==='datos'&&(agenda.dpaso==='cedula'||agenda.dpaso==='cel')&&!(agenda.datos&&agenda.datos.conf)){ var dg=((agenda.datos&&agenda.datos.buf)||'')+aDigitos(t); estado('oye','🟢 Oigo: '+(dg||'…')+'  ('+Math.min(dg.length,10)+' de 10)'); var pt=burbuja.querySelector('#auraPts'); if(pt) pt.innerHTML=puntos(Math.min(dg.length,10)); }
      else estado('oye','🟢 «'+t.slice(-30)+'»');
      if(res.isFinal) procesar(t,alts); };
    r.onerror=function(e){ dep('✖ '+e.error); if(/not-allowed|service-not-allowed/.test(e.error)){ procesado=true; pausa('🔒 Permite el micrófono y activa Siri (Configuración › Siri), o escríbeme'); } };
    r.onend=function(){ clearInterval(vig); dep('■ terminó solo'); iosOcupado=false; oyendo=false; micB.classList.remove('oye'); btn.classList.remove('aura-oye');
      if(!procesado&&ult) procesar(ult,altsUlt);
      else if(!procesado&&!oyoAlgo){ iosAutoFallo++; conversando=false; pausa('🔉 No te escuché bien. Acércate un poco al teléfono, toca 🎤 y habla enseguida, o escríbeme'); }
      if(vozPendiente){ var v=vozPendiente; vozPendiente=null; setTimeout(function(){ hablar(v[0],v[1]); },150); }
      if(iosEsperando){ iosEsperando=false; setTimeout(escucharIOS,300); } };
    try{ r.start(); dep('pidiendo micrófono (iPhone)'); }catch(e){ dep('start falló: '+e.message); iosOcupado=false; pausa('⚠️ No pude abrir el micrófono. Toca 🎤 otra vez o escríbeme'); }
  }
  function pendiente(){ if(typeof agenda==='undefined'||!agenda||!agenda.paso) return '';
    if(agenda.paso==='datos'){ var b=(agenda.datos&&agenda.datos.buf)||''; return agenda.dpaso==='correo'?'tu correo':agenda.dpaso==='cedula'?'tu cédula'+(b?' (llevas '+b.length+' de 10)':''):agenda.dpaso==='cel'?'tu celular'+(b?' (llevas '+b.length+' de 10)':''):'tu nombre completo'; }
    return agenda.paso==='servicio'?'el servicio':agenda.paso==='hora'?'el día y la hora':''; }
  function pausa(txt,porSilencio){ micB.classList.add('pausa'); micB.classList.remove('oye');
    var pend=pendiente(); estado('pausa', txt||(pend?'🎤 Micrófono apagado · toca «Hablar» y dime '+pend:'🎤 Micrófono apagado · toca «Hablar» para seguir')); if(rec) micB.classList.add('llama');
    if(txt || !porSilencio || !burbuja.classList.contains('abierta')) return;
    if(!pend && avisoPausa) return; avisoPausa=true;
    micB.classList.add('llama');
    var av=burbuja.querySelector('.pausaAv'); if(!av){ av=document.createElement('div'); av.className='pausaAv'; var f=burbuja.querySelector('form.esc'); if(f) burbuja.insertBefore(av,f); else burbuja.appendChild(av); }
    av.innerHTML='🔉 No te escuché bien. <b>Acércate un poco al teléfono</b> y habla con voz normal. No pierdes nada: '+(pend?'toca 🎤 y dime <b>'+esc(pend)+'</b>.':'toca 🎤 para seguir conversando.')+'<button type="button" data-continuar>🎤 Continuar</button>';
    av.scrollIntoView({block:'nearest'}); }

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
    var h='<button class="x" type="button" aria-label="Terminar">✕</button><div class="est '+estAct[0]+'">'+estHTML()+'</div>';
    if(ultima && !esGuia) h+='<div class="yo">Tú: «'+esc(ultima)+'»</div>';
    h+='<div class="txt">'+esc(texto)+'</div>';
    if(opciones) h+='<div class="acc">'+opciones+'</div>';
    if(extra) h+=extra;
    if(!urgente && !fin) h+='<form class="esc"><input type="text" placeholder="✍️ O escríbeme aquí…" aria-label="Escribe tu pregunta" enterkeyhint="send"><button type="submit" aria-label="Enviar">➤</button></form>';
    if(!urgente) h+='<div class="tipA" aria-live="polite"><span class="tipI">'+consejoActual()+'</span></div>';
    burbuja.innerHTML=h; burbuja.scrollTop=0; rotarConsejos();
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
      if(esEco(n)) return;
      if(agenda&&agenda.paso){ if(agendaResponder(q,n,porVoz)) return; if(agenda&&agenda.paso==='listo'&&(QUIERE.test(n)||/(cita|turno|agend|reserv)/.test(n))&&!/(otra|nueva|otro) (cita|turno|hora|horario|dia)/.test(n)){ mostrar('Tu horario ya está elegido: '+agenda.resumen+' 👇 Ahora solo faltan tus datos.', '<button type="button" class="p" data-dictar>🎤 Dictarle mis datos a Aura</button><a href="'+agenda.url+'">✍️ Escribirlos yo en el formulario</a><button type="button" data-otro>🔄 Elegir otra hora</button>', true); return; } }
      if(dudas){ var k=/\b(1|uno|primera|primero)\b/.test(n)?0:/\b(2|dos|segunda|segundo)\b/.test(n)?1:/\b(3|tres|tercera|tercero)\b/.test(n)?2:-1; if(k>=0&&dudas[k]){ var d=dudas[k]; dudas=null; responder(d,porVoz); return; } dudas=null; }
      var r=M.buscar(q);
      if(window.AuraMemoria) r=AuraMemoria.aplicar(n,r);
      if(!(r&&r.urgente) && !(r&&/^labio-/.test(r.id||'')) && esAgendar(n, r&&r.id?r:null)){ agenda=null; agendaInicio(r&&r.cita?n+' '+r.cita:n,porVoz,r&&r.id==='horario'); return; }
      if(agenda) agenda=null;
      if(r&&r.dudas){ dudas=r.dudas; if(window.AuraMemoria) AuraMemoria.olvidar();
        var ops=r.dudas.map(function(d,i){ return '<button type="button" data-op="'+i+'">'+(i+1)+') '+esc(etiqueta(d.id))+'</button>'; }).join('')+'<a class="w" target="_blank" rel="noopener" href="'+WA+encodeURIComponent('Hola, vengo de Aura y tengo una pregunta: '+q)+'">Ninguna: WhatsApp</a>';
        mostrar('No estoy segura de haberte entendido. ¿Quisiste decir…? Toca una opción o dime el número.', ops);
        hablar('No estoy segura de haberte entendido. ¿Quisiste decir: '+r.dudas.map(function(d,i){return (i+1)+', '+etiqueta(d.id);}).join('; ')+'?', function(){ if(conversando&&porVoz) setTimeout(escucharAuto,400); else pausa('🎤 Micrófono apagado · toca «Hablar» o elige una opción'); });
        return; }
      responder(r,porVoz);
    });
  }
  function responder(r, porVoz){
    var texto, servicio='', urg=false;
    if(window.AuraMemoria) AuraMemoria.anotar(r);
    if(r&&r.urgente){ urg=true; texto=r.animo?'Siento mucho que estés pasando por esto. No tienes que pasar por esto sin apoyo: llama ahora al 911 o pídele a alguien de confianza que se quede contigo. Aquí también estamos: puedes escribirnos por WhatsApp.':'Lo que me cuentas puede ser una urgencia. Por favor acude de inmediato al servicio de emergencias más cercano o llama al 911.'; }
    else if(r&&r.saludo){ texto='¡Hola! Qué gusto saludarte. Pregúntame sobre embarazo, cesárea, Papanicolaou, VPH, menopausia o nuestros servicios.'; }
    else if(r){ texto=r.r; servicio=r.s==='-'?'':r.s; }
    else texto='Esa pregunta la vemos mejor en consulta, para darte una respuesta segura. ¿Te ayudo a agendar o prefieres escribirnos por WhatsApp? También puedes preguntarme de otra forma.';
    var ops = urg ? '<a class="p" href="tel:911">📞 Llamar al 911</a><a class="w" target="_blank" rel="noopener" href="'+WA+encodeURIComponent('Hola, es una urgencia, vengo de Aura.')+'">💬 Avisar</a>'
            : (r&&(r.id==='gracias'||r.id==='adios')) ? '' : botones(servicio,texto);
    var desp=r&&(r.id==='gracias'||r.id==='adios');
    mostrar(texto, ops, false, urg, (urg||desp)?'':sugerir(r));
    hablar(texto, function(){ if(conversando&&porVoz&&!urg) setTimeout(escucharAuto,400); else { conversando=false; pausa('🎤 Micrófono apagado · toca «Hablar» para otra pregunta'); } });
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
  var ultimaVoz='';
  function esEco(n){ /* si lo que «oyó» es casi lo mismo que Aura acaba de decir, se ignora */
    if(!ultimaVoz||!M) return false; var a=M.norm(ultimaVoz).split(' '), b=n.split(' ').filter(function(w){return w.length>2;}); if(b.length<5) return false;
    var dentro=b.filter(function(w){ return a.indexOf(w)>=0; }).length; return b.length>=5 && dentro/b.length>=0.85; }
  /* ---------- AGENDAR CONVERSANDO (paso 2) · solo lee horarios; no guarda nada ---------- */
  var SERVICIOS=[
    ['Control de embarazo','control prenatal',/(embara[sz]|prenatal|ecograf|cesarea|parto|obstetr|gestac|encinta)/],
    ['Colposcopía','colposcop',/(colposcop|penescop)/],
    ['VPH','vph',/(vph|papiloma|berruga|verruga)/],
    ['Láser íntimo','laser',/(laser|incontinencia|sequedad|resequedad|rejuvenec)/],
    ['Pediatría','pediatrica',/(pediatr|nino|nina|recien nacido)/],
    ['Sueroterapia u ozono','sueroterapia',/(suero|o[sz]ono)/],
    ['Estética y regenerativa','estetica',/(estetic|plasma|prp|labioplast|regenerat|cabello)/],
    ['Consulta ginecológica','consulta ginecologica',/(ginecolog|chequeo|papanicol|citologia|flujo|regla|menstru|quiste|mioma|anticoncep|diu|implante|mama|seno|menopaus|urinaria|picazon|picason|consulta general|control normal)/]
  ];
  var SERV_CHIPS=[7,0,1,2,3,4,5,6];
  var agenda=null;
  var QUIERE=/(quiero|quisiera|necesito|dame|deme|sacar|separar|pedir|apartar|hacer|tener|me das|me da|puedo).{0,25}(cita|turno|consulta|agendar|reserva)|agend|reserv|(hay|tienen|tiene) (espacio|cupo|turno|horario|disponib)|horarios? (libre|disponible)|turnos? libre|dias (libres|disponibles)|fechas (libres|disponibles)|que dias (hay|tienen|tiene)|(ver|muestrame|muestra|mostrar|ensename|ensenar|dame) (todo|todos|todas|el calendario|los dias|las fechas|los horarios)|calendario (de citas|libre|disponible)/;
  var NO_AGENDA=['cambiar-cita','precio','primera-consulta','duracion-consulta','acompanante','pago','seguros','resultados'];
  function esAgendar(n,r){ if(r&&NO_AGENDA.indexOf(r.id)>=0) return false; if(/(cambiar|cancel|anular|mover|reprogram|no (voy|puedo) ir)/.test(n)) return false; return (r&&(r.id==='agendar'||r.id==='horario'))||QUIERE.test(n); }
  function servicioDe(n){ for(var i=0;i<SERVICIOS.length;i++) if(SERVICIOS[i][2].test(n)) return SERVICIOS[i]; return null; }
  var NUM={una:1,uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,mediodia:12};
  var NUMH={trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20};
  var DSEM={domingo:0,lunes:1,martes:2,miercoles:3,jueves:4,viernes:5,sabado:6};
  var DIAW={primero:1,uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20,veintiuno:21,veintiun:21,veintidos:22,veintitres:23,veinticuatro:24,veinticinco:25,veintiseis:26,veintisiete:27,veintiocho:28,veintinueve:29,treinta:30,'treinta y uno':31,'treinta y un':31};
  var DIAW_RE=new RegExp(' (el dia |el |dia |lunes |martes |miercoles |jueves |viernes |sabado |domingo )('+Object.keys(DIAW).sort(function(a,b){return b.length-a.length;}).join('|')+')(?= )','g');
  function isoD(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  /* devuelve {fecha?, hora?, primera?} a partir del texto normalizado */
  function leerDiaHora(n){
    var t=' '+n.replace(/\b(\d{1,2}) (\d{2})\b/g,'$1:$2')+' ', o={}, hoy=new Date();
    t=t.replace(DIAW_RE,function(_,pre,w){ var q=pre.trim(); return ' '+(/^(el|dia|el dia)$/.test(q)?pre:pre+'el ')+DIAW[w]; });
    if(/ (la |el )?(primera|primero|mas (cercana|pronto|temprano)|lo antes posible|cualquiera) /.test(t)) o.primera=true;
    if(/ (todos los dias|todo el mes|todas las fechas|todos los horarios|que dias|cuales dias|que fechas|dias libres|dias disponibles|fechas libres|fechas disponibles|ver todo|mes completo|este mes|el mes|calendario|otros dias|otras fechas|mas dias|toda la disponibilidad|disponibilidad|toda la agenda|la agenda|agenda completa|todos los turnos|todos los cupos|todas las citas|citas disponibles|citas libres|turnos disponibles|turnos libres|cupos disponibles|horarios disponibles|horarios libres|todas las horas|todos los espacios|espacios libres|espacios disponibles|que horarios|cuando hay|cuando tienen|cuando tiene|que hay libre|que tienes libre|que tienen libre|todo lo disponible|todo lo libre) /.test(t)) o.todo=true;
    if(/ (esta semana) /.test(t)) o.semana=0; else if(/ (la )?(proxima|siguiente) semana /.test(t)) o.semana=1;
    var mm0=/ (en|de|para) (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) /.exec(t); if(mm0&&!/ \d{1,2} de /.test(t)) o.mes=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'].indexOf(mm0[2]);
    var am=/ (de|en|por) la manana /.test(t), pm=/ (de|en|por) la (tarde|noche) /.test(t);
    var t2=t.replace(/ (de|en|por) la manana /g,' ');
    if(/ pasado manana /.test(t2)){ var d=new Date(); d.setDate(d.getDate()+2); o.fecha=isoD(d); }
    else if(/ manana /.test(t2)){ var d1=new Date(); d1.setDate(d1.getDate()+1); o.fecha=isoD(d1); }
    else if(/ hoy /.test(t2)) o.fecha=isoD(hoy);
    else { for(var k in DSEM){ if(t2.indexOf(' '+k+' ')>=0){ o.dsem=DSEM[k]; break; } }
      var m=/ (el |dia )?(\d{1,2}) de (diciembre|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre) /.exec(t2)||/ (el|dia) (\d{1,2}) /.exec(t2)||/ (lunes|martes|miercoles|jueves|viernes|sabado|domingo) (\d{1,2}) /.exec(t2); if(m) o.dmes=+m[2]; }
    if(o.dmes) delete o.dsem;
    /* «16 horas», «dieciséis horas», «16 h», «16 y 30» (formato de 24 horas) */
    t=t.replace(/ (trece|catorce|quince|dieciseis|diecisiete|dieciocho|diecinueve|veinte|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce) (horas|hrs|h) /g,function(_,w,u){ return ' '+(NUMH[w]||NUM[w])+' '+u+' '; });
    t=t.replace(/ (\d{1,2}) (y|con) (\d{2}) (horas|hrs|h) /g,' $1:$3 ').replace(/ (\d{1,2}) (horas|hrs|h) (y|con) (media|cuarto) /g,' a las $1 y $4 ').replace(/ (\d{1,2})(?::(\d{2}))? (horas|hrs|h) /g,function(_,a,b){ return ' a las '+a+(b?':'+b:'')+' '; });
    var h=/ (a las|a la|las|tipo|como a las|alas|para las) (\d{1,2})(?::(\d{2}))? /.exec(t)||/ (\d{1,2}):(\d{2}) /.exec(t);
    var hh=null, mm=0;
    if(h){ if(h[1]&&/\d/.test(h[1])){ hh=+h[1]; mm=+h[2]; } else { hh=+h[2]; mm=h[3]?+h[3]:0; } }
    else { var w=/ (a las|a la|las|alas|para las) (una|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce) /.exec(t); if(w) hh=NUM[w[2]]; else if(/ mediodia /.test(t)) hh=12; }
    if(hh!==null){ if(/ y media /.test(t)) mm=30; else if(/ y cuarto /.test(t)) mm=15; else if(!mm){ var ym=new RegExp(' '+hh+' (y|con) (\\d{2}) ').exec(t); if(ym) mm=+ym[2]; }
      if(pm&&hh<12) hh+=12; else if(!am&&hh>=1&&hh<=7) hh+=12; o.hora=String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0'); }
    return o;
  }
  function filtraDia(libres,o){ return libres.filter(function(d){ if(o.fecha) return d.fecha===o.fecha; var p=d.fecha.split('-'), f=new Date(+p[0],+p[1]-1,+p[2]);
    if(o.dmes) return f.getDate()===o.dmes; if(o.dsem!==undefined) return f.getDay()===o.dsem; return true; }); }
  function bonitoDia(d){ return d.dia.charAt(0).toUpperCase()+d.dia.slice(1); }
  function horasHTML(lista){ var g={}, orden=[]; lista.forEach(function(d){ if(!g[d.fecha]){ g[d.fecha]=[]; orden.push(d.fecha); } g[d.fecha].push(d); });
    function franja(h){ var x=+h.slice(0,2); return x<12?0:(x<18?1:2); } var FR=['☀️ Mañana','🌤️ Tarde','🌙 Noche'];
    return '<div class="hrs">'+orden.map(function(f){ var por=[[],[],[]]; g[f].forEach(function(d){ por[franja(d.hora)].push(d); });
      return '<div class="hdia"><div class="htit">🗓️ '+esc(bonitoDia(g[f][0]))+'</div>'+por.map(function(L,k){ if(!L.length) return '';
        return '<div class="hfr"><span>'+FR[k]+'</span><div class="hbt">'+L.map(function(d){ return '<button type="button" data-slot="'+d.fecha+'|'+d.hora+'">'+d.hora+'</button>'; }).join('')+'</div></div>'; }).join('')+'</div>'; }).join('')
      +'<small class="hnota">Toca una hora o dímela con tu voz 🎤</small></div>'; }
  function calendarioHTML(dias,cuenta){
    var MESES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'], hoy=new Date(), hoyI=isoD(hoy), meses=[];
    dias.forEach(function(d){ var k=d.fecha.slice(0,7); if(meses.indexOf(k)<0) meses.push(k); });
    return '<div class="cal">'+meses.slice(0,3).map(function(k){ var y=+k.slice(0,4), m=+k.slice(5,7)-1, pri=new Date(y,m,1), total=new Date(y,m+1,0).getDate(), hueco=(pri.getDay()+6)%7, h='';
      for(var x=0;x<hueco;x++) h+='<i></i>';
      for(var dd=1; dd<=total; dd++){ var f=k+'-'+String(dd).padStart(2,'0'), c=cuenta[f];
        h+= c ? '<button type="button" data-dia="'+f+'" class="si'+(f===hoyI?' hoy':'')+'" aria-label="'+dd+' de '+MESES[m]+', '+c+' horas libres">'+dd+'<em>'+c+'</em></button>'
              : '<i class="'+(f<hoyI?'pas':'no')+(f===hoyI?' hoy':'')+'">'+dd+'</i>'; }
      return '<div class="cmes"><div class="ctit">'+MESES[m]+' '+y+'</div><div class="cgrid"><b>L</b><b>M</b><b>M</b><b>J</b><b>V</b><b>S</b><b>D</b>'+h+'</div></div>'; }).join('')
      +'<div class="cley"><span class="p1"></span> con horarios libres (el número = horas) <span class="p2"></span> sin horarios</div></div>'; }
  /* «sí» y «no» como los dice la gente (y como los escribe el reconocedor: c, ci, así, chi…) */
  function limpiaSN(t){ return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim(); }
  var RE_SI=/^(s+i+|c+i*|sip|sipi|chi|asi|asi es|aja+|claro|correct[oa]|exact[oa]|dale|ok|okey|okay|oki|okis|vale|de una|por supuesto|afirmativo|perfecto|bueno|listo|eso|eso es|esa|me sirve|esta bien|esa esta bien|asi esta bien|si señora|si senora)( |$)/;
  function esNo(t){ var n=limpiaSN(t); return /^(no|nop|nope|nel|nada|negativo)( |$)/.test(n)||/(esta mal|incorrect|equivoc|corrig|cambi|error)/.test(n); }
  function esSi(t){ var n=limpiaSN(t); if(!n||esNo(n)||/\b(no|otr[oa]s?|pero|mejor)\b/.test(n)) return false; return RE_SI.test(n); }
  function sinoHTML(si,no,aSi,aNo){ return '<div class="sino"><button type="button" class="si" '+aSi+'>✅ '+si+'</button><button type="button" class="no" '+aNo+'>❌ '+no+'</button></div>'; }
  function seguirEscuchando(porVoz){ return function(){ if(conversando&&porVoz) setTimeout(escucharAuto,400); else { var pe=pendiente(); pausa(pe?'🎤 Micrófono apagado · toca «Hablar» y dime '+pe:'🎤 Micrófono apagado · toca «Hablar» o una opción'); } }; }
  function agendaInicio(n,porVoz,horario){
    var s=servicioDe(n); agenda={paso:'servicio', servicio:s, pedido:leerDiaHora(n)};
    if(!s){ var ch=SERV_CHIPS.map(function(i){ return '<button type="button" data-serv="'+i+'">'+esc(SERVICIOS[i][0])+'</button>'; }).join('');
      mostrar((horario?'Atendemos con cita previa. ':'')+'¡Con gusto te ayudo a agendar! 📅 ¿Para qué servicio es la cita?', ch, true);
      hablar('¡Con gusto te ayudo a agendar! ¿Para qué servicio es la cita? Por ejemplo: consulta ginecológica o control de embarazo.', seguirEscuchando(porVoz)); return; }
    agendaHoras(porVoz, leerDiaHora(n));
  }
  function agendaHoras(porVoz, pedido){
    agenda.paso='hora'; mostrar('⏳ Buscando horarios libres para '+agenda.servicio[0].toLowerCase()+'…', null, true);
    if(!window.AuraHorarios){ agendaFalla(); return; }
    window.AuraHorarios.cargar().then(function(m){
      if(!agenda) return;
      agenda.libres=m.libres;
      if(pedido&&(pedido.todo||pedido.semana!==undefined||pedido.mes!==undefined)&&!pedido.hora&&!pedido.fecha&&pedido.dsem===undefined&&!pedido.dmes){ agendaMes(porVoz,pedido); return; }
      if(pedido&&(pedido.fecha||pedido.hora||pedido.dsem!==undefined||pedido.dmes||pedido.primera)){ if(agendaElegir(pedido,porVoz)) return; }
      if(!m.libres.length){ agenda=null; mostrar('Por ahora no veo horarios libres en línea 😔 Escríbenos por WhatsApp y te buscamos un turno.', botones('',''), false); hablar('Por ahora no veo horarios libres en línea. Escríbenos por WhatsApp y te buscamos un turno.', seguirEscuchando(false)); return; }
      var dias=[], vis=[]; m.libres.forEach(function(d){ if(dias.indexOf(d.fecha)<0){ if(dias.length>=3) return; dias.push(d.fecha); } if(vis.filter(function(x){return x.fecha===d.fecha;}).length<4) vis.push(d); });
      mostrar('Para '+agenda.servicio[0].toLowerCase()+' tengo estos horarios libres. ¿Cuál prefieres?', horasHTML(vis)+'<button type="button" data-otro>🗓️ Ver todos los días</button>', true);
      var a=vis[0], b=vis[1];
      hablar('Para '+agenda.servicio[0].toLowerCase()+', lo más cercano es '+a.dia+' a las '+a.hora+(b?(b.fecha===a.fecha?', o a las '+b.hora:', o '+b.dia+' a las '+b.hora):'')+'. ¿Cuál prefieres?', seguirEscuchando(porVoz));
    }).catch(agendaFalla);
  }
  function agendaFalla(){ var s=agenda&&agenda.servicio; agenda=null; mostrar('No pude ver los horarios en este momento. Toca «Agendar» y los ves en el calendario.', botones(s?s[1]:'',''), false); hablar('No pude ver los horarios en este momento. Toca agendar y los ves en el calendario.', function(){ pausa('🎤 Micrófono apagado · toca «Hablar» para otra pregunta'); }); }
  /* intenta elegir un horario; devuelve true si respondió algo */
  function agendaElegir(o,porVoz){
    var L=agenda.libres||[]; if(!L.length) return false;
    var tieneDia=o.fecha||o.dsem!==undefined||o.dmes; if(!tieneDia&&o.hora&&agenda.ctx){ o.fecha=agenda.ctx; }
    if(o.primera&&!o.hora&&!o.fecha&&o.dsem===undefined&&!o.dmes){ agendaListo(L[0],porVoz); return true; }
    var delDia=(o.fecha||o.dsem!==undefined||o.dmes)?filtraDia(L,o):L;
    if(o.hora){ var ex=delDia.filter(function(d){ return d.hora===o.hora; });
      if(ex.length){ agendaListo(ex[0],porVoz); return true; }
      var cerca=delDia.length?delDia:L, ref=+o.hora.slice(0,2)*60+(+o.hora.slice(3));
      cerca=cerca.slice().sort(function(a,b){ return Math.abs(+a.hora.slice(0,2)*60+(+a.hora.slice(3))-ref)-Math.abs(+b.hora.slice(0,2)*60+(+b.hora.slice(3))-ref); }).slice(0,3)
        .sort(function(a,b){ return (a.fecha+a.hora).localeCompare(b.fecha+b.hora); });
      var pidioDia=delDia!==L, msg=pidioDia&&!delDia.length?'Ese día no tengo horarios libres 😔 Lo más cercano a las '+o.hora+' es:':'A las '+o.hora+(pidioDia?' de ese día':'')+' no tengo libre 😔 Lo más cercano es:';
      var bd=bonitoDia(cerca[0]); bd=/^(Hoy|Mañana)/.test(bd)?bd.toLowerCase():'el '+bd.charAt(0).toLowerCase()+bd.slice(1);
      mostrar(msg+'\n\n¿Te sirve '+bd+' a las '+cerca[0].hora+'?', sinoHTML('Sí, me sirve','No, otra hora','data-sug-si','data-sug-no')+horasHTML(cerca), true);
      hablar('A esa hora no tengo libre. Lo más cercano es '+cerca[0].dia+' a las '+cerca[0].hora+'. ¿Te sirve? Di sí o no.', seguirEscuchando(porVoz)); agenda.sugerido=cerca[0]; return true; }
    if(o.primera&&delDia!==L&&delDia.length&&!o.hora){ agendaListo(delDia[0],porVoz); return true; }
    if(delDia!==L){ if(!delDia.length){ var p=L.slice(0,4); mostrar('Ese día no tengo horarios libres 😔 Lo más cercano:', horasHTML(p), true); hablar('Ese día no tengo horarios libres. Lo más cercano es '+p[0].dia+' a las '+p[0].hora+'.', seguirEscuchando(porVoz)); return true; }
      agenda.ctx=delDia[0].fecha; agenda.vista='dia'; var v=delDia.slice(0,8); mostrar(bonitoDia(v[0])+' tengo libre a estas horas. ¿Cuál prefieres?', horasHTML(v), true);
      hablar(bonitoDia(v[0])+' tengo libre a las '+v.slice(0,3).map(function(d){return d.hora;}).join(', ')+'. ¿Cuál prefieres?', seguirEscuchando(porVoz)); return true; }
    return false;
  }
  /* todos los días libres (o de una semana / un mes): botones por día; al tocar uno se ven sus horas */
  function agendaMes(porVoz,o){
    if(agenda) agenda.vista='mes';
    var L=(agenda&&agenda.libres)||[], hoy=new Date(); hoy.setHours(0,0,0,0);
    var sel=L.filter(function(d){ var p=d.fecha.split('-'), f=new Date(+p[0],+p[1]-1,+p[2]);
      if(o&&o.mes!==undefined&&o.mes>=0) return f.getMonth()===o.mes;
      if(o&&o.semana!==undefined){ var ini=new Date(hoy); ini.setDate(hoy.getDate()-((hoy.getDay()+6)%7)+7*o.semana); var fin=new Date(ini); fin.setDate(ini.getDate()+7); return f>=ini&&f<fin; }
      return true; });
    var dias=[], cuenta={}; sel.forEach(function(d){ if(!cuenta[d.fecha]){ cuenta[d.fecha]=0; dias.push(d); } cuenta[d.fecha]++; });
    if(!dias.length){ if(o&&(o.mes!==undefined||o.semana!==undefined)){ agendaMes(porVoz,{nota:'En esas fechas todavía no hay horarios libres en línea 😔 '}); } else { mostrar('Por ahora no veo horarios libres en línea 😔 Escríbenos por WhatsApp y te buscamos un turno.', botones('',''), false); } return; }
    var CORTO=['dom','lun','mar','mié','jue','vie','sáb'], MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
    var chips=dias.map(function(d){ var p=d.fecha.split('-'), f=new Date(+p[0],+p[1]-1,+p[2]);
      return '<button type="button" data-dia="'+d.fecha+'">'+CORTO[f.getDay()]+' '+f.getDate()+' '+MES[f.getMonth()]+' <small>· '+cuenta[d.fecha]+(cuenta[d.fecha]===1?' hora':' horas')+'</small></button>'; }).join('');
    var tit=(o&&o.semana===0)?'esta semana':(o&&o.semana===1)?'la próxima semana':(o&&o.mes>=0&&o.mes!==undefined)?'en '+['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'][o.mes]:'';
    mostrar(((o&&o.nota)||'')+'📅 Estos son '+(tit?'los días libres '+tit:'todos los días con horarios libres')+' ('+dias.length+'). Toca un día del calendario para ver sus horas, o dime cuál prefieres.', calendarioHTML(dias,cuenta), true);
    hablar(((o&&o.nota)?'En esas fechas todavía no hay horarios libres. ':'')+'Tengo '+dias.length+(dias.length===1?' día libre':' días libres')+(tit?' '+tit:'')+'. Los primeros son: '+dias.slice(0,4).map(function(d){return d.dia;}).join(', ')+'. ¿Qué día prefieres?', seguirEscuchando(porVoz));
  }
  function agendaListo(d,porVoz){
    var s=agenda.servicio; agenda=null;
    var url='formulariocita.html?servicio='+encodeURIComponent(s[1])+'&fecha='+d.fecha+'&hora='+d.hora;
    mostrar('¡Perfecto! ✅\n📋 '+s[0]+'\n🗓️ '+bonitoDia(d)+' a las '+d.hora+'\n📍 Edificio Ágora 21, Guayaquil\n\nAhora tus datos: cédula, celular y nombres. Te recomiendo escribirlos tú para que queden exactos. ¿Cómo prefieres?',
      '<button type="button" class="p" data-teclado>⌨️ Los escribo yo aquí (recomendado)</button><button type="button" data-dictar>🎤 Te dicto cédula y celular</button><a href="'+url+'">📝 Ir directo al formulario</a><button type="button" data-otro>🔄 Elegir otra hora</button>', true);
    agenda={paso:'listo', servicio:s, url:url, resumen:s[0]+' · '+bonitoDia(d)+' a las '+d.hora};
    hablar('¡Perfecto! '+s[0]+', '+d.dia+' a las '+d.hora+'. Ahora tus datos. Te recomiendo escribirlos tú para que queden exactos. También puedes dictarme la cédula y el celular, o ir directo al formulario.', seguirEscuchando(porVoz));
  }
  function agendaResponder(q,n,porVoz){
    if(agenda.paso==='servicio'){ var s=servicioDe(n); if(!s&&/(normal|general|ginecolog|revision|chequeo|control)/.test(n)) s=SERVICIOS[7];
      var o0=leerDiaHora(n), tiene=o0.fecha||o0.hora||o0.dsem!==undefined||o0.dmes||o0.primera||o0.todo||o0.semana!==undefined||o0.mes!==undefined;
      if(!s&&(tiene||/(otro dia|otros dias|mas dias|cualquiera|no se)/.test(n))) s=SERVICIOS[7];
      if(s){ agenda.servicio=s; var pe=agenda.pedido||{}; ['fecha','hora','dsem','dmes','primera','todo','semana','mes'].forEach(function(k){ if(o0[k]===undefined&&pe[k]!==undefined) o0[k]=pe[k]; }); agendaHoras(porVoz, o0); return true; } return false; }
    if(agenda.paso==='hora'){ var o=leerDiaHora(n);
      if(agenda.vista==='mes'&&!o.hora&&!o.fecha&&o.dsem===undefined&&!o.dmes){ var nb=n.replace(/^(el|dia|el dia|quiero el|quiero|prefiero el|prefiero|me sirve el|mejor el|para el) /,'').trim(), nd=/^\d{1,2}$/.test(nb)?+nb:DIAW[nb]; if(nd>=1&&nd<=31) o.dmes=nd; }
      if(agenda.sugerido&&esSi(n)){ agendaListo(agenda.sugerido,porVoz); return true; }
      if(agenda.sugerido&&esNo(n)&&!o.hora&&!o.fecha&&o.dsem===undefined&&!o.dmes){ sugNo(porVoz); return true; }
      if((o.todo||o.semana!==undefined||o.mes!==undefined)&&!o.hora&&!o.fecha&&o.dsem===undefined&&!o.dmes){ agendaMes(porVoz,o); return true; }
      if(agendaElegir(o,porVoz)) return true;
      /* no entendió la hora: NO reiniciar la cita, volver a preguntar solo la hora */
      if(/\d|hora|tarde|manana|noche|las |una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce/.test(n)||n.split(' ').length<=4){ agenda.fallosHora=(agenda.fallosHora||0)+1;
        var Lh=agenda.libres||[], vh=(agenda.ctx?Lh.filter(function(d){ return d.fecha===agenda.ctx; }):Lh).slice(0,8); mostrar('No te entendí bien la hora 🙏 Toca una de estas, o dímela así: «a las 4 de la tarde».', horasHTML(vh.length?vh:Lh.slice(0,8)), true); hablar('No te entendí bien la hora. Dímela así: a las cuatro de la tarde. O toca una hora.', seguirEscuchando(porVoz)); return true; }
      return false; }
    if(agenda.paso==='datos'){ datosResponder(q,porVoz); return true; }
    if(agenda.paso==='listo'){ if(/(otra hora|otro horario|cambiar la hora|cambiar hora)/.test(n)){ agenda.paso='hora'; agendaHoras(porVoz,{}); return true; }
      if(agenda.datos&&agenda.datos.nombres){ if(esSi(n)||/^(ir|reservar|continuar)/.test(n)){ datosIr(); return true; } if(/(corregir|cambiar|mal|error)/.test(n)){ agenda.datos={}; datosPreguntar('cedula',porVoz); return true; } }
      else { if((esSi(n)||/(dict|te los digo|por voz|con mi voz)/.test(n))&&!/(formulario|escrib)/.test(n)){ agenda.datos={}; agenda.modo='voz'; datosPreguntar('cedula',porVoz); return true; } if(/(formulario)/.test(n)){ location.href=agenda.url; return true; } if(/(escrib|yo los pongo|yo mismo|yo misma|teclado|aqui)/.test(n)){ agenda.datos={}; agenda.modo='teclado'; datosPreguntar('cedula',false); return true; } } }
    return false;
  }
  function agendaOtros(porVoz){ var L=(agenda&&agenda.libres)||[], dias=[]; L.forEach(function(d){ if(dias.indexOf(d.fecha)<0) dias.push(d.fecha); });
    var sig=dias.slice(3,7), v=[]; L.forEach(function(d){ if(sig.indexOf(d.fecha)>=0 && v.filter(function(x){return x.fecha===d.fecha;}).length<4) v.push(d); });
    if(!v.length){ mostrar('No tengo más días libres en línea por ahora. Escríbenos por WhatsApp y te ayudamos.', botones('',''), false); agenda=null; return; }
    agenda.paso='hora'; mostrar('Estos son otros días libres. ¿Cuál prefieres?', horasHTML(v), true); hablar('Te muestro otros días libres. ¿Cuál prefieres?', seguirEscuchando(porVoz)); }
  function sugNo(porVoz){ agenda.sugerido=null; agenda.paso='hora'; var L=agenda.libres||[];
    mostrar('Está bien 👍 Elige otra hora, o dime qué día prefieres.', horasHTML(L.slice(0,9))+'<button type="button" data-otro>🗓️ Ver todos los días</button>', true);
    hablar('Está bien. Elige otra hora, o dime qué día prefieres.', seguirEscuchando(porVoz)); }
  burbuja.addEventListener('click',function(e){ var b=e.target.closest('[data-sug-si],[data-sug-no]'); if(!b||!agenda||!agenda.sugerido) return; if(synth) synth.cancel(); conversando=false; callarMic();
    if(b.hasAttribute('data-sug-si')){ ultima='Sí'; agendaListo(agenda.sugerido,false); return; } ultima='No'; sugNo(false); });
  function agendaClic(e){ var b=e.target.closest('[data-slot],[data-serv],[data-otro],[data-dia]'); if(!b||!burbuja.contains(b)) return; if(synth) synth.cancel(); conversando=false; callarMic();
    if(b.hasAttribute('data-serv')){ if(!agenda) agenda={}; agenda.servicio=SERVICIOS[+b.getAttribute('data-serv')]; ultima=agenda.servicio[0]; agendaHoras(false,{}); return; }
    if(b.hasAttribute('data-otro')){ if(!agenda||!agenda.libres){ agenda={servicio:(agenda&&agenda.servicio)||SERVICIOS[7]}; agendaHoras(false,{todo:true}); return; } agenda.paso='hora'; agendaMes(false,{}); return; }
    if(b.hasAttribute('data-dia')){ if(!agenda||!agenda.libres) return; agenda.paso='hora'; ultima=b.textContent; agendaElegir({fecha:b.getAttribute('data-dia')},false); return; }
    var p=b.getAttribute('data-slot').split('|'), d=((agenda&&agenda.libres)||[]).filter(function(x){ return x.fecha===p[0]&&x.hora===p[1]; })[0]; if(d&&agenda){ ultima=bonitoDia(d)+' '+d.hora; agendaListo(d,false); } }
  burbuja.addEventListener('click', agendaClic);
  burbuja.addEventListener('click', function(e){ if(e.target.closest('[data-continuar]')){ if(IOS){ escucharIOS(); return; } reintento=0; if(synth) synth.cancel(); conversando=true; escuchar(); } });
  /* ---------- DICTAR MIS DATOS (fase 1.5) · quedan solo en este celular hasta que la paciente toca Reservar ---------- */
  var U={cero:0,sero:0,zero:0,uno:1,una:1,un:1,dos:2,tres:3,tre:3,cuatro:4,cuatros:4,cinco:5,sinco:5,cinko:5,seis:6,seys:6,sies:6,sei:6,siete:7,siet:7,ocho:8,nueve:9,nuebe:9,nuev:9};
  var E10={diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20,veintiuno:21,veintiun:21,veintidos:22,veintitres:23,veinticuatro:24,veinticinco:25,veintiseis:26,veintisiete:27,veintiocho:28,veintinueve:29};
  var DEC={treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90};
  var CEN={cien:100,ciento:100,doscientos:200,doscientas:200,trescientos:300,trescientas:300,cuatrocientos:400,cuatrocientas:400,quinientos:500,quinientas:500,seiscientos:600,seiscientas:600,setecientos:700,setecientas:700,ochocientos:800,ochocientas:800,novecientos:900,novecientas:900};
  function aDigitos(txt){ /* «cero nueve ochenta y cuatro…» o «09 84 …» → «0984…» */
    var w=String(txt||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(Boolean), out='';
    for(var i=0;i<w.length;i++){ var x=w[i];
      if(/^\d+$/.test(x)){ out+=x; continue; }
      if(U[x]!==undefined){ out+=U[x]; continue; }
      if(E10[x]!==undefined){ out+=E10[x]; continue; }
      if(DEC[x]!==undefined){ var v=DEC[x]; if(w[i+1]==='y'&&U[w[i+2]]!==undefined){ v+=U[w[i+2]]; i+=2; } out+=v; continue; }
      if(CEN[x]!==undefined){ var c=CEN[x], sig=w[i+1];
        if(c===100&&x==='cien'){ out+='100'; continue; }
        if(E10[sig]!==undefined){ c+=E10[sig]; i++; } else if(DEC[sig]!==undefined){ c+=DEC[sig]; i++; if(w[i+1]==='y'&&U[w[i+2]]!==undefined){ c+=U[w[i+2]]; i+=2; } } else if(U[sig]!==undefined&&sig!=='cero'){ c+=U[sig]; i++; }
        out+=c; continue; }
      if(x==='doble'&&U[w[i+1]]!==undefined){ out+=String(U[w[i+1]])+String(U[w[i+1]]); i++; continue; }
    }
    return out; }
  function cedulaOk(c){ if(!/^\d{10}$/.test(c)) return false; var pr=+c.slice(0,2), t=+c[2]; if(!((pr>=1&&pr<=24)||pr===30)||t>6) return false;
    var s=0; for(var i=0;i<9;i++){ var v=+c[i]; if(i%2===0){ v*=2; if(v>9) v-=9; } s+=v; } var ver=s%10===0?0:10-s%10; return ver===+c[9]; }
  function separarNombre(t){ var w=String(t).replace(/[.,;:!?¿¡"«»]/g,' ').trim().replace(/\s+/g,' ').replace(/^(me llamo|mi nombre es|soy)\s+/i,'').split(' ').filter(Boolean).map(function(x){ return x.charAt(0).toUpperCase()+x.slice(1).toLowerCase(); });
    if(w.length>=4) return [w.slice(0,2).join(' '), w.slice(2).join(' ')]; if(w.length===3) return [w[0], w.slice(1).join(' ')]; if(w.length===2) return [w[0],w[1]]; return [w.join(' '),'']; }
  /* consejos que van cambiando solos (suaves, sin molestar) */
  var tipN=0, tipT=null;
  function consejos(){ var dat=typeof agenda!=='undefined'&&agenda&&agenda.paso==='datos', voz=dat&&agenda.modo!=='teclado';
    if(dat&&voz) return ['🐢 Habla despacio y con pausas: yo te espero','⌨️ ¿Más rápido? Escríbelo en el cuadro de arriba','🔄 ¿Me equivoqué? Di «borra» y empezamos de nuevo','✅ Al final te muestro el número para que lo confirmes'];
    if(dat) return ['⌨️ Escribe con calma; nadie más ve tus datos','🔒 Tus datos quedan solo en tu celular','🎤 ¿Prefieres hablar? Toca el micrófono'];
    if(IOS) return [tecladoIOS?'🎙️ Toca el cuadro y usa el micrófono del teclado para dictar':'📱 En iPhone toca «Hablar» 🎤 cada vez que quieras hablarme','🎙️ También puedes dictar con el micrófono del teclado','✍️ ¿Prefieres escribir? Usa el cuadro de abajo','🐢 Habla pausado para entenderte mejor','📅 Di «quiero una cita» y te muestro los horarios'];
    return ['✍️ ¿Prefieres escribir? Usa el cuadro de abajo','🎤 Toca el micrófono y háblame con calma','🐢 Habla pausado para entenderte mejor','📅 Di «quiero una cita» y te muestro los horarios','👋 Para terminar di «Gracias Aura, nada más»']; }
  function consejoActual(){ var L=consejos(); return L[tipN%L.length]; }
  function rotarConsejos(){ clearInterval(tipT); tipT=setInterval(function(){ var el=burbuja.querySelector('.tipI'); if(!el||!burbuja.classList.contains('abierta')) return; tipN++; el.classList.add('fuera'); setTimeout(function(){ el.textContent=consejoActual(); el.classList.remove('fuera'); },300); },5500); }
  /* ===== DATOS DE LA PACIENTE 2.0 · cédula, celular y 2 nombres + 2 apellidos, escritos o dictados ===== */
  function nd(t){ return String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').trim(); }
  var PARTIC=['de','del','la','las','los','y','san','santa','da','do','dos','van','von','mc','di'];
  function capi(w){ return PARTIC.indexOf(nd(w))>=0?w.toLowerCase():w.charAt(0).toUpperCase()+w.slice(1).toLowerCase(); }
  function tokensNombre(t){ var w=String(t||'').replace(/[0-9.,;:!?¿¡"«»()]/g,' ').replace(/^\s*(me llamo|mi nombre es|mi nombre completo es|soy|y mis apellidos son|mis apellidos son|mis apellidos|apellidos?)\s+/i,'').split(/\s+/).filter(Boolean), out=[], pre='';
    w.forEach(function(x){ if(PARTIC.indexOf(nd(x))>=0){ pre+=(pre?' ':'')+x.toLowerCase(); return; } out.push((pre?pre+' ':'')+capi(x)); pre=''; });
    if(pre&&out.length) out[out.length-1]+=' '+pre; return out; }
  function asignar(tk){ var r={n1:'',n2:'',a1:'',a2:''};
    if(tk.length===1) r.n1=tk[0]; else if(tk.length===2){ r.n1=tk[0]; r.a1=tk[1]; } else if(tk.length===3){ r.n1=tk[0]; r.a1=tk[1]; r.a2=tk[2]; }
    else if(tk.length>=4){ r.n1=tk[0]; r.n2=tk[1]; r.a1=tk[2]; r.a2=tk.slice(3).join(' '); } return r; }
  var DATOS_PASOS={
    cedula:{m:'✏️ Corrige tu cédula escribiéndola aquí (10 números).', t:'🪪 Escribe tu número de cédula (10 números).', p:'🪪 Dime tu número de cédula como te lo sepas: de uno en uno, de dos en dos o en grupos. Puedes hacer pausas; al final te la muestro para que la confirmes.', v:'Dime tu número de cédula, como te lo sepas. Puedes hacer pausas.'},
    cel:{m:'✏️ Corrige tu celular escribiéndolo aquí (10 números, empieza con 09).', t:'📱 Escribe tu celular con WhatsApp (10 números, empieza con 09).', p:'📱 Ahora dime tu celular con WhatsApp (empieza con 09). Puedes decirlo por partes; al final te lo muestro para que lo confirmes.', v:'Ahora dime tu número de celular, como te lo sepas.'},
    correo:{m:'📧 Corrige tu correo electrónico.', t:'📧 Por último, tu correo electrónico (opcional). Sirve para enviarte la confirmación de la cita.', p:'📧 Por último, tu correo electrónico (opcional).', v:''},
    nombre:{m:'👤 Escribe tus nombres y apellidos.', t:'👤 Ahora escribe tus nombres y apellidos (así quedan bien escritos). En Ecuador normalmente son 2 nombres y 2 apellidos.', p:'👤 Dime tus 2 nombres y tus 2 apellidos, con calma y con pausas. Los voy poniendo en los cuadros. Cuando termines di «listo».', v:'Por último, dime tus dos nombres y tus dos apellidos, con calma. Cuando termines, di listo.'}
  };
  function datosD(){ return agenda.datos||(agenda.datos={}); }
  function mayus(t){ return String(t||'').replace(/\s+/g,' ').trim().toLocaleUpperCase('es'); }
  function leerNombreCampos(){ var d=datosD(); ['n1','n2','a1','a2'].forEach(function(k){ var i=burbuja.querySelector('#aura_'+k); if(i) d[k]=mayus(i.value); }); }
  function puntos(n){ return '<b>'+'●'.repeat(n)+'</b><i>'+'○'.repeat(Math.max(0,10-n))+'</i>'; }
  function cajaDatos(paso){ var d=datosD();
    if(paso==='correo') return '<div class="cajaD"><input id="auraMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" value="'+esc(d.email||'')+'" placeholder="tucorreo@gmail.com"><div class="avisoNom" id="auraAvisoMail"></div><button type="button" class="p" data-enviar-dato>Siguiente ➤</button><button type="button" data-sin-correo>No tengo correo · omitir</button></div>';
    if(paso==='nombre'){ var f=function(k,ph,req){ return '<label class="cmp"><span>'+ph+(req?' *':'')+'</span><input id="aura_'+k+'" type="text" autocomplete="off" autocapitalize="characters" value="'+esc(d[k]||'')+'" placeholder="'+(req?'Obligatorio':'Si tienes')+'"></label>'; };
      return '<div class="cajaD nom">'+f('n1','Primer nombre',1)+f('n2','Segundo nombre',0)+f('a1','Primer apellido',1)+f('a2','Segundo apellido',0)+'<div class="avisoNom" id="auraAvisoNom"></div><button type="button" class="p" data-enviar-dato>Siguiente ➤</button></div>'; }
    var val=d.buf||(paso==='cedula'?d.cedula:d.cel)||'';
    return '<div class="cajaD"><input id="auraNum" type="tel" inputmode="numeric" pattern="[0-9]*" maxlength="10" autocomplete="off" value="'+esc(val)+'" placeholder="• • • • • • • • • •"><div class="cuenta"><span class="pts" id="auraPts">'+puntos(val.length)+'</span><span><span id="auraCuenta">'+val.length+'</span> de 10'+(paso==='cel'?' · empieza con 09':'')+'</span></div><button type="button" class="p" data-enviar-dato>Siguiente ➤</button></div>'; }
  function datosPantalla(texto, extra, enfocar){ var paso=agenda.dpaso;
    mostrar(texto+'\n\n🔒 Tus datos quedan solo en tu celular hasta que tú toques «Reservar».', cajaDatos(paso)+(extra||'')+'<button type="button" data-salir-datos>📝 Ir al formulario</button>', true, false, '', true);
    activarCaja(paso, enfocar);
    var t=burbuja.querySelector('.txt'); if(t&&t.innerHTML.indexOf('&lt;&lt;NUM&gt;&gt;')>=0){ var d=datosD(), b=d.buf||''; t.innerHTML=t.innerHTML.replace('&lt;&lt;NUM&gt;&gt;','<span class="numDict"><b>'+esc((d.partes||[b]).join(' · '))+'</b> <i>'+'•'.repeat(Math.max(0,10-b.length))+'</i></span>'); } }
  function datosPreguntar(paso,porVoz,err,manual){ agenda.paso='datos'; agenda.dpaso=paso; var d=datosD(); d.conf=null; var P=DATOS_PASOS[paso], tecl=agenda.modo==='teclado'||manual||paso==='nombre'||paso==='correo';
    if(manual||paso==='nombre'||paso==='correo'){ conversando=false; callarMic(); }
    datosPantalla((err?err+'\n\n':'')+(manual?P.m:tecl?P.t:P.p), '', tecl);
    if(paso==='correo'&&agenda.modo!=='teclado'){ estado('', '⌨️ Escribe tu correo'); hablar('Ahora, si tienes, escribe tu correo electrónico. Es opcional.', function(){ estado('', '⌨️ Escribe tu correo'); }); return; }
    if(paso==='nombre'&&agenda.modo!=='teclado'){ estado('', '⌨️ Escribe tus nombres en los cuadros'); hablar('Ahora escribe tus nombres y apellidos en los cuadros, así quedan bien escritos.', function(){ estado('', '⌨️ Escribe tus nombres en los cuadros'); }); return; }
    if(tecl){ estado('', paso==='nombre'?'⌨️ Escribe tus nombres':'⌨️ Escribe los 10 números'); if(err) hablar(err.replace(/[⚠️✅🔄]/g,''), function(){ estado('', '⌨️ Escribe aquí'); }); return; }
    hablar(err?err.replace(/[⚠️✅🔄]/g,'')+' '+P.v:P.v, seguirEscuchando(porVoz)); }
  function mejorAlternativa(r){ var alt=[]; for(var i=0;i<r.length;i++) alt.push(r[i].transcript);
    if(typeof agenda==='undefined'||!agenda||agenda.paso!=='datos') return alt[0];
    var d=datosD();
    if(agenda.dpaso==='nombre'){ var m=alt[0], pm=-1; alt.forEach(function(t,k){ var tk=tokensNombre(t), pts=(/\d/.test(t)?-50:0)+tk.length*3-k; if(pts>pm){ pm=pts; m=t; } }); d.oido=m; return m; }
    var falta=10-(d.buf||'').length, mejor=alt[0], pm2=-1;
    alt.forEach(function(t,k){ var n=aDigitos(t).length, pts=(n>0&&n<=falta?100:0)+Math.min(n,falta)*5-k; if(pts>pm2){ pm2=pts; mejor=t; } });
    d.oido=mejor; return mejor; }
  function activarCaja(paso, enfocar){
    var bt=burbuja.querySelector('[data-enviar-dato]'); if(!bt) return;
    var num=burbuja.querySelector('#auraNum'), campos=[].slice.call(burbuja.querySelectorAll('.cajaD.nom input'));
    var mail=burbuja.querySelector('#auraMail'); if(mail){ mail.addEventListener('focus',function(){ conversando=false; reintento=99; callarMic(); if(synth) synth.cancel(); }); bt.onclick=function(){ correoEnviar(mail.value); }; mail.addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); correoEnviar(mail.value); } }); mail.addEventListener('input',function(){ var a=burbuja.querySelector('#auraAvisoMail'); if(a) a.innerHTML=''; }); if(enfocar) setTimeout(function(){ mail.focus(); },250); return; }
    function parar(){ conversando=false; reintento=99; callarMic(); if(synth) synth.cancel(); estado('', '⌨️ Escribiendo… toca 🎤 si quieres volver a dictar'); }
    (num?[num]:campos).forEach(function(x){ x.addEventListener('focus',parar); });
    function enviar(){ var d=datosD();
      if(num){ var v=num.value.replace(/\D/g,''); if(!v){ num.focus(); return; } d.buf=''; d.partes=[]; datosResponder(v,false,true); return; }
      leerNombreCampos(); nombreConfirmar(false,true); }
    bt.onclick=enviar;
    if(num){ num.addEventListener('input',function(){ num.value=num.value.replace(/\D/g,'').slice(0,10); var c=burbuja.querySelector('#auraCuenta'); if(c) c.textContent=num.value.length; var pt=burbuja.querySelector('#auraPts'); if(pt) pt.innerHTML=puntos(num.value.length); if(num.value.length===10) setTimeout(function(){ if(num.isConnected&&num.value.length===10&&document.activeElement===num) enviar(); },450); });
      num.addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); enviar(); } }); }
    campos.forEach(function(x,i){ x.addEventListener('input',function(){ var p0=x.selectionStart, p1=x.selectionEnd, up=x.value.toLocaleUpperCase('es'); if(up!==x.value){ x.value=up; try{ x.setSelectionRange(p0,p1); }catch(_){} } var a=burbuja.querySelector('#auraAvisoNom'); if(a) a.textContent=''; datosD().faltaOk=false; });
      x.addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); if(campos[i+1]) campos[i+1].focus(); else enviar(); } }); });
    if(enfocar) setTimeout(function(){ var p=num||campos.filter(function(c){ return !c.value; })[0]||campos[0]; if(p) p.focus(); },250);
  }
  /* revisa los 4 cuadros; si falta 2.º nombre o 2.º apellido, pregunta una vez */
  function nombreConfirmar(porVoz, escrito){ var d=datosD(), av=burbuja.querySelector('#auraAvisoNom');
    var malo=function(t){ return t && !/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{2,}$/.test(t); };
    if(!d.n1||d.n1.length<2||!d.a1||d.a1.length<2){ var m='⚠️ Falta tu '+(!d.n1||d.n1.length<2?'primer nombre':'primer apellido')+'.'; if(av&&escrito){ av.textContent=m; (burbuja.querySelector(!d.n1?'#aura_n1':'#aura_a1')||{}).focus&&burbuja.querySelector(!d.n1?'#aura_n1':'#aura_a1').focus(); } else nombreAvance(porVoz,m); return; }
    if([d.n1,d.n2,d.a1,d.a2].some(malo)){ var m2='⚠️ Los nombres solo llevan letras. Revisa los cuadros.'; if(av&&escrito) av.textContent=m2; else nombreAvance(porVoz,m2); return; }
    if((!d.n2||!d.a2)&&!d.faltaOk){ d.faltaOk=true; var q='¿No tienes '+(!d.n2&&!d.a2?'segundo nombre ni segundo apellido':!d.n2?'segundo nombre':'segundo apellido')+'?';
      if(av&&escrito){ av.innerHTML='🤔 '+q+' Si es así, toca <b>Siguiente</b> otra vez. Si sí tienes, escríbelo arriba.'; return; }
      nombreAvance(porVoz,'🤔 '+q+' Si es así di «así está bien» o toca Siguiente. Si sí tienes, dímelo.'); return; }
    d.nombres=[d.n1,d.n2].filter(Boolean).join(' '); d.apellidos=[d.a1,d.a2].filter(Boolean).join(' ');
    if(d.volver){ d.volver=false; datosResumen(); return; } datosPreguntar('correo',false); }
  /* nombre dictado con pausas: va llenando los 4 cuadros en orden */
  function nombreResponder(q,porVoz){ var d=datosD(); var nn=nd(q);
    if(/(borra|de nuevo|otra vez|equivoq|corrij|empez)/.test(nn)){ d.n1=d.n2=d.a1=d.a2=''; d.tok=[]; d.faltaOk=false; datosPreguntar('nombre',porVoz,'🔄 Listo, empecemos de nuevo.'); return; }
    var acepta=esSi(nn)||/^(listo|ya|ya esta|eso es todo|esta bien|asi esta bien|completo|correcto|si|asi es|nada mas|no tengo( segundo (nombre|apellido))?|no|ninguno)$/.test(nn);
    var sinCola=String(q).replace(/(,|\s)+(listo|ya esta|eso es todo|nada mas|es todo)\s*[.!]?\s*$/i,''); var dijoFin=sinCola!==String(q);
    if(acepta){ if(/no tengo|^no$|ninguno/.test(nn)) d.faltaOk=true; nombreConfirmar(porVoz,false); return; }
    var nuevos=tokensNombre(sinCola); if(!nuevos.length){ nombreAvance(porVoz,'⚠️ No te entendí. Dímelo despacio o escríbelo en los cuadros.'); return; }
    d.tok=(d.tok||[]).concat(nuevos); var r=asignar(d.tok); d.n1=r.n1; d.n2=r.n2; d.a1=r.a1; d.a2=r.a2; d.faltaOk=false;
    if(dijoFin||d.tok.length>=4){ nombreAvance(porVoz,null,true); return; }
    nombreAvance(porVoz); }
  function nombreAvance(porVoz,aviso,revisar){ var d=datosD();
    var txt=(aviso?aviso+'\n\n':'')+(revisar?'👀 Revisa que cada nombre esté en su cuadro. Si algo está mal, corrígelo escribiendo. ¿Está bien? Di «sí» o toca Siguiente.':'👤 Voy poniendo tu nombre en los cuadros. Sigue con calma; cuando termines di «listo».')+(d.oido?'\n👂 Escuché: «'+d.oido+'»':'');
    datosPantalla(txt, '<button type="button" data-borrar-num>🔄 Empezar de nuevo</button>', false);
    if(revisar){ hablar('Revisa que cada nombre esté en su cuadro. ¿Está bien?', seguirEscuchando(porVoz)); return; }
    if(aviso){ hablar(aviso.replace(/[⚠️🤔]/g,''), seguirEscuchando(porVoz)); return; }
    estado('oye','🐢 Te espero… sigue con tu nombre'); if(conversando&&porVoz) setTimeout(escucharAuto,250); else pausa('🎤 Micrófono apagado · toca «Hablar» y sigue con tu nombre'); }
  function datosAvance(porVoz){ var d=datosD(), que=agenda.dpaso==='cedula'?'cédula':'celular';
    datosPantalla('🎧 Te voy anotando tu '+que+':\n\n<<NUM>>'+(d.oido?'\n👂 Escuché: «'+d.oido+'»':'')+'\n\nSigue con los números que faltan, con calma. Llevas '+(d.buf||'').length+' de 10.\nSi algo salió mal, corrígelo en el cuadro 👇', '<button type="button" data-borrar-num>🔄 Empezar de nuevo</button>', false);
    if(conversando&&porVoz) setTimeout(escucharAuto,250); else pausa('🎤 Micrófono apagado · toca «Hablar» y sigue con '+pendiente()); }
  function siguientePaso(actual,porVoz,ok){ var d=datosD(); if(d.volver){ d.volver=false; datosResumen(); return; } datosPreguntar(actual==='cedula'?'cel':'nombre',porVoz,ok); }
  function datosResponder(q,porVoz,escrito){ var d=datosD();
    if(d.conf&&!escrito){ var nc=nd(q);
      if(esSi(nc)||/^(es correcta|es correcto)( |$)/.test(nc)){ var v=d.conf; d.conf=null; aceptarNum(agenda.dpaso,v,porVoz); return; }
      if(esNo(nc)||/mal/.test(nc)){ var v2=d.conf; d.conf=null; d.buf=v2; datosPreguntar(agenda.dpaso,false,'',true); d.buf=''; return; }
      d.conf=null; d.buf=''; d.partes=[]; }
    if(agenda.dpaso==='nombre'){ datosPreguntar('nombre',false,'⌨️ Los nombres escríbelos tú en los cuadros, así quedan bien escritos.'); return; }
    if(agenda.dpaso==='correo'){ datosPreguntar('correo',false,'⌨️ El correo escríbelo tú en el cuadro, así queda exacto.'); return; }
    if(agenda.dpaso==='cedula'||agenda.dpaso==='cel'){ var nn=nd(q);
      if(/(borra|de nuevo|otra vez|empez|equivoq|corrij|mal dicho|no no)/.test(nn)){ d.buf=''; d.partes=[]; datosPreguntar(agenda.dpaso,porVoz,'🔄 Listo, empecemos de nuevo.'); return; }
      var nuevos=aDigitos(q); if(!nuevos){ datosPreguntar(agenda.dpaso,porVoz,'⚠️ No escuché números'+(porVoz?' (escuché: «'+q+'»)':'')+'.'); return; }
      var buf=escrito?nuevos:(d.buf||'')+nuevos;
      if(buf.length<10){ d.buf=buf; d.partes=escrito?[buf]:(d.partes||[]).concat([nuevos]); if(escrito){ datosPreguntar(agenda.dpaso,false,'⚠️ Faltan '+(10-buf.length)+' números.'); return; } datosAvance(porVoz); return; }
      d.buf=''; d.partes=[]; if(buf.length>10){ datosPreguntar(agenda.dpaso,porVoz,'⚠️ Me salieron '+buf.length+' números ('+buf+'). Empecemos de nuevo.'); return; }
      var okNum=agenda.dpaso==='cedula'?cedulaOk(buf):/^09\d{8}$/.test(buf);
      if(!okNum){ d.buf=buf; datosPreguntar(agenda.dpaso,porVoz,agenda.dpaso==='cedula'?'⚠️ La cédula '+buf+' no parece correcta. Corrígela escribiendo.':'⚠️ El celular '+buf+' debe empezar con 09. Corrígelo escribiendo.', !escrito); d.buf=''; return; }
      if(escrito){ aceptarNum(agenda.dpaso,buf,porVoz); return; }
      confirmarNum(agenda.dpaso,buf,porVoz); return; }
    if(agenda.dpaso==='nombre'){ nombreResponder(q,porVoz); }
  }
  function grupos(v){ return v.replace(/(\d{3})(\d{3})(\d{4})/,'$1 $2 $3'); }
  function confirmarNum(paso,buf,porVoz){ var d=datosD(); d.conf=buf; d.buf=''; d.partes=[];
    var que=paso==='cedula'?'cédula':'celular';
    mostrar('¿Tu '+que+' es este número?\n\n<<NUM>>\n\nSi está bien di «sí» o toca ✅. Si está mal, toca ✏️ y lo corriges escribiendo.', sinoHTML('Sí, es correcto','No, lo corrijo','data-num-ok','data-num-mal'), true, false, '', true);
    var t=burbuja.querySelector('.txt'); if(t) t.innerHTML=t.innerHTML.replace('&lt;&lt;NUM&gt;&gt;','<span class="numDict"><b>'+grupos(buf)+'</b></span>');
    hablar('¿Tu '+que+' es '+buf.split('').join(' ')+'? Di sí, o toca corregir.', seguirEscuchando(porVoz)); }
  function aceptarNum(paso,buf,porVoz){ var d=datosD(); d.conf=null; d.buf=''; d.partes=[]; if(agenda.modo==='voz'&&rec&&paso==='cedula'){ conversando=true; porVoz=true; }
    if(paso==='cedula'){ d.cedula=buf; siguientePaso('cedula',porVoz,'✅ Cédula confirmada: '+grupos(buf)+'.'); return; }
    d.cel=buf; siguientePaso('cel',porVoz,'✅ Celular confirmado: '+grupos(buf)+'.'); }
  burbuja.addEventListener('click',function(e){ var b=e.target.closest('[data-num-ok],[data-num-mal]'); if(!b||!agenda||!agenda.datos||!agenda.datos.conf) return; if(synth) synth.cancel(); var v=agenda.datos.conf, voz=conversando;
    if(b.hasAttribute('data-num-ok')){ aceptarNum(agenda.dpaso,v,false); return; }
    agenda.datos.conf=null; agenda.datos.buf=v; datosPreguntar(agenda.dpaso,false,'',true); agenda.datos.buf=''; });
  /* correo: revisa forma y errores típicos (gmial, hotmal, .con…) */
  var DOM={'gmial.com':'gmail.com','gmal.com':'gmail.com','gmai.com':'gmail.com','gamil.com':'gmail.com','gmail.co':'gmail.com','gmail.con':'gmail.com','gmail.cm':'gmail.com','gmail.es':'gmail.com','hotmal.com':'hotmail.com','hotmial.com':'hotmail.com','hotmai.com':'hotmail.com','hotmail.con':'hotmail.com','hotmail.co':'hotmail.com','hotmil.com':'hotmail.com','outlok.com':'outlook.com','outlook.con':'outlook.com','yahoo.con':'yahoo.com','yaho.com':'yahoo.com','yahoo.co':'yahoo.com','icloud.con':'icloud.com'};
  function correoEnviar(v, forzar){ var d=datosD(), a=burbuja.querySelector('#auraAvisoMail'); v=String(v||'').trim().toLowerCase().replace(/\s+/g,'');
    if(!v){ if(a) a.innerHTML='Escribe tu correo, o toca «No tengo correo · omitir».'; return; }
    if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(v)){ if(a) a.innerHTML='⚠️ Ese correo no parece completo. Ejemplo: <b>ana.perez@gmail.com</b>'; return; }
    var dom=v.split('@')[1], sug=DOM[dom];
    if(sug&&!forzar){ var bueno=v.split('@')[0]+'@'+sug; if(a) a.innerHTML='🤔 ¿Quisiste decir <b>'+esc(bueno)+'</b>?<div class="sugMail"><button type="button" data-mail-usar="'+esc(bueno)+'">✅ Sí, usar ese</button><button type="button" data-mail-tal="'+esc(v)+'">No, está bien así</button></div>'; return; }
    d.email=v; d.sinCorreo=false; d.volver=false; datosResumen(); }
  burbuja.addEventListener('click',function(e){ var b=e.target.closest('[data-mail-usar],[data-mail-tal],[data-sin-correo]'); if(!b||!agenda) return;
    if(b.hasAttribute('data-sin-correo')){ var d=datosD(); d.email=''; d.sinCorreo=true; d.volver=false; datosResumen(); return; }
    if(b.hasAttribute('data-mail-usar')){ correoEnviar(b.getAttribute('data-mail-usar'),true); return; }
    correoEnviar(b.getAttribute('data-mail-tal'),true); });
  function datosResumen(){ var d=datosD(); agenda.paso='listo';
    mostrar('¡Listo! ✅ Revisa que todo esté bien:\n🪪 Cédula: '+grupos(d.cedula)+'\n📱 Celular: '+grupos(d.cel)+'\n👤 '+d.nombres+' '+d.apellidos+'\n📧 '+(d.email||'Sin correo')+'\n🗓️ '+agenda.resumen+'\n\nSi algo está mal, toca ✏️ en ese dato. Si todo está bien, toca «Ir a reservar»: el formulario se abrirá lleno y solo tocas «Reservar cita».',
      '<button type="button" class="p" data-ir-datos>✅ Todo está bien · Ir a reservar</button><button type="button" data-editar="cedula">✏️ Cédula</button><button type="button" data-editar="cel">✏️ Celular</button><button type="button" data-editar="nombre">✏️ Nombre</button><button type="button" data-editar="correo">✏️ Correo</button>', true);
    hablar('Listo. Revisa que todos tus datos estén bien y toca: ir a reservar.', function(){ pausa('✅ Toca «Ir a reservar»'); }); }
  function datosIr(){ try{ sessionStorage.setItem('auraDatosCita', JSON.stringify({t:Date.now(), cedula:agenda.datos.cedula, cel:agenda.datos.cel, nombres:agenda.datos.nombres, apellidos:agenda.datos.apellidos, email:agenda.datos.email||''})); }catch(e){} location.href=agenda.url; }
  burbuja.addEventListener('click', function(e){ var b=e.target.closest('[data-dictar],[data-teclado],[data-ir-datos],[data-salir-datos],[data-borrar-num],[data-nom-listo],[data-editar]'); if(!b||!agenda) return; if(synth) synth.cancel(); conversando=false; callarMic();
    if(b.hasAttribute('data-editar')){ var dd=datosD(); dd.volver=true; dd.buf=''; dd.faltaOk=false; agenda.modo='teclado'; datosPreguntar(b.getAttribute('data-editar'),false); return; }
    if(b.hasAttribute('data-teclado')){ agenda.datos={}; agenda.modo='teclado'; datosPreguntar('cedula',false); return; }
    if(b.hasAttribute('data-dictar')){ agenda.datos={}; agenda.modo=rec?'voz':'teclado'; conversando=!!rec; datosPreguntar('cedula',!!rec); return; }
    if(b.hasAttribute('data-ir-datos')){ datosIr(); return; }
    if(b.hasAttribute('data-nom-listo')){ leerNombreCampos(); nombreConfirmar(false,true); return; }
    if(b.hasAttribute('data-borrar-num')){ if(agenda.datos){ agenda.datos.buf=''; agenda.datos.partes=[]; if(agenda.dpaso==='nombre'){ var D=agenda.datos; D.n1=D.n2=D.a1=D.a2=''; D.tok=[]; D.faltaOk=false; } } datosPreguntar(agenda.dpaso,false,'🔄 Listo, empecemos de nuevo.'); return; }
    if(b.hasAttribute('data-salir-datos')){ location.href=agenda.url; } });
  function iniciar(){
    clearInterval(rotar); globo.style.display='none';
    micB.classList.add('visible'); motor();
    if(!rec){ mostrar('Para hablar conmigo abre esta web en Chrome o Safari. Mientras tanto, toca «Ver más» y escríbeme tu pregunta.', '<button type="button" data-mas>➕ Ver más</button>', true); estado('pausa','Sin micrófono en este navegador'); return; }
    var txtHola=IOS?'¡Hola! Soy Aura 🌸\n\n📱 En iPhone: toca 🎤 «Hablar» cada vez que quieras hablarme. Te diré «te escucho» y ahí hablas.\n✕ Para terminar di «Gracias Aura, nada más».':'¡Hola! Soy Aura 🌸 Ya te estoy escuchando: hazme tu pregunta.\n\n🟢 Cuando el botón esté verde, habla.\n✕ Para terminar di «Gracias Aura, nada más».';
    var hola=function(){ mostrar(txtHola, null, true, false, sugerir(null)); };
    hola(); motor().then(function(){ if(!ultima) hola(); });
    if(IOS){ conversando=false; hablar('¡Hola! Soy Aura. Toca hablar cuando quieras decirme algo.', function(){ pausa('🎤 Toca «Hablar» para hablarme'); }); return; }
    conversando=true; hablar('¡Hola! Soy Aura. Ya te estoy escuchando, hazme tu pregunta.', function(){ escuchar(); });
  }
  function terminar(conVoz){
    conversando=false; dudas=null; if(window.AuraMemoria) AuraMemoria.olvidar(); try{ rec&&rec.stop(); }catch(_){}
    var t='Se desactivará la conversación. ¡Cuídate mucho! 🌸';
    mostrar(t+'\n\nCuando quieras volver a hablar, tócame otra vez.', null, true, false, '', true);
    agenda=null; var cerrarTodo=function(){ setTimeout(function(){ burbuja.className='aura-caja'; micB.className=''; estadoB.className=''; hablando(false); btn.classList.remove('aura-oye'); avisoPausa=false; ultima=''; preguntados={}; }, 1800); };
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
  /* ---------- 1.5: la muñeca se puede mover y recuerda su sitio ---------- */
  var CLAVE='auraPos', pos=null, arr=null, movio=false, stPos=document.createElement('style'); document.head.appendChild(stPos);
  try{ pos=JSON.parse(localStorage.getItem(CLAVE)); }catch(e){}
  if(!pos||!isFinite(pos.x)||!isFinite(pos.y)) pos=null;
  function lim(v,a,b){ return Math.max(a,Math.min(b,v)); }
  /* en celular la página achica la muñeca (zoom); aquí se fija el mismo tamaño */
  function ancho_(){ return window.innerWidth<961?58:96; }
  function alto_(){ return window.innerWidth<961?106:176; }
  function colocar(){
    if(!pos){ stPos.textContent=''; return; }
    var W=document.documentElement.clientWidth, H=window.innerHeight, w=ancho_(), h=alto_();
    var x=Math.round(lim(pos.x,0,1)*(W-w)), y=Math.round(lim(pos.y,0,1)*(H-h));
    y=lim(y,4,H-h-(W<961?78:8)); x=lim(x,2,W-w-2);
    var der=x+w/2>W/2, abajo=y+h/2>H/2;
    var mx=lim(x+w/2-26,8,W-60), my=y-60; if(my<8) my=y+h+8;
    var ancho=Math.min(290,W-24), bx=der?x-ancho-4:x+w+4; bx=lim(bx,8,W-ancho-8);
    var tapa=(bx<x+w&&bx+ancho>x); /* pantalla angosta: el globito va encima o debajo */
    var by, v;
    if(abajo){ by=tapa?H-y+66:Math.max(84,H-y-h); v='top:auto!important;bottom:'+by+'px!important;max-height:'+Math.max(160,Math.min(440,H-by-10))+'px!important'; }
    else { by=tapa?y+h+66:Math.max(8,y); v='bottom:auto!important;top:'+by+'px!important;max-height:'+Math.max(160,Math.min(440,H-by-84))+'px!important'; }
    stPos.textContent='#auraBtn{zoom:1!important;width:'+w+'px!important;height:'+h+'px!important;left:'+x+'px!important;top:'+y+'px!important;right:auto!important;bottom:auto!important}'
      +'#auraMic,#auraOido{left:'+mx+'px!important;top:'+my+'px!important;right:auto!important;bottom:auto!important}'
      +'#auraEstado{top:'+(my+12)+'px!important;bottom:auto!important;'+(mx>W/2?'right:'+(W-mx+10)+'px!important;left:auto!important;max-width:'+(mx-18)+'px!important':'left:'+(mx+62)+'px!important;right:auto!important;max-width:'+(W-mx-70)+'px!important')+'}'
      +'#auraBurbuja{left:'+bx+'px!important;right:auto!important;width:'+ancho+'px!important;'+v+'}';
  }
  btn.style.touchAction='none'; btn.style.userSelect='none'; btn.style.webkitUserSelect='none'; btn.style.webkitTouchCallout='none';
  btn.addEventListener('pointerdown',function(e){ if(e.button) return; var r=btn.getBoundingClientRect(); movio=false; arr={dx:e.clientX-r.left,dy:e.clientY-r.top,x0:e.clientX,y0:e.clientY}; try{ btn.setPointerCapture(e.pointerId); }catch(_){} });
  btn.addEventListener('pointermove',function(e){ if(!arr) return; if(!movio&&Math.abs(e.clientX-arr.x0)+Math.abs(e.clientY-arr.y0)<10) return; movio=true;
    var W=document.documentElement.clientWidth-ancho_(), H=window.innerHeight-alto_();
    pos={x:lim((e.clientX-arr.dx)/(W||1),0,1), y:lim((e.clientY-arr.dy)/(H||1),0,1)}; colocar(); });
  function soltar(){ if(!arr) return; arr=null; if(movio){ try{ localStorage.setItem(CLAVE,JSON.stringify(pos)); }catch(_){} setTimeout(function(){ movio=false; },350); } }
  btn.addEventListener('pointerup',soltar); btn.addEventListener('pointercancel',soltar);
  btn.addEventListener('click',function(e){ if(movio){ e.stopImmediatePropagation(); e.preventDefault(); } },true);
  window.addEventListener('resize',colocar);
  btn.onclick=function(){ if(movio){ movio=false; return; } if(burbuja.classList.contains('abierta')){ if(oyendo){ try{rec.stop();}catch(_){} conversando=false; } else { conversando=true; escuchar(); } } else iniciar(); };
  micB.onclick=function(){ if(IOS){ escucharIOS(); return; } reintento=0; if(oyendo){ conversando=false; try{rec.stop();}catch(_){} pausa('⏸️ Pausaste · toca 🎤'); } else { if(synth) synth.cancel(); conversando=true; escuchar(); } };
  globo.onclick=function(e){ if(e.target.classList.contains('x')){ clearInterval(rotar); globo.style.display='none'; return; } iniciar(); };

  function poner(){ [globo,burbuja,estadoB,micB,btn,panel].forEach(function(x){ document.body.appendChild(x); }); colocar(); }
  if(document.body) poner(); else document.addEventListener('DOMContentLoaded',poner);
  window.__auraPrueba={preguntar:preguntar, iniciar:iniciar, ultimaVoz:function(){ return ultimaVoz; }, silencio:function(){ conversando=false; pausa(null,true); }};
})();
