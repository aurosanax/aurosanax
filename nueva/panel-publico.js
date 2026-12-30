/* Aplica en las páginas lo que se configura en el panel. Sin script, o si no responde, no cambia nada. */
(function(){
'use strict';
var SCRIPT=window.PANEL_SCRIPT; if(!SCRIPT) return;
var WA='593984567660', IG='aurosanax';
var archivo=location.pathname.split('/').pop()||'index.html';
var id={'index.html':'inicio','mi-embarazo.html':'embarazo','guia-ginecologia.html':'ginecologia','guia-menopausia.html':'menopausia','guia-estetica-intima.html':'intima','guia-vph.html':'vph','guia-papanicolaou.html':'papanicolaou','guia-laser-co2.html':'laser-co2'}[archivo];
if(!id) return;
var conf=null;
function guardado(k,v){try{ if(v!==undefined) sessionStorage.setItem(k,v); return sessionStorage.getItem(k) }catch(e){return null}}
function cambiar(a){
  var h=a.getAttribute('href')||'';
  if(conf.whatsapp && h.indexOf('wa.me/'+WA)>-1) a.setAttribute('href',h.replace('wa.me/'+WA,'wa.me/'+conf.whatsapp));
  if(conf.instagram && h.indexOf('instagram.com/'+IG)>-1) a.setAttribute('href',h.replace('instagram.com/'+IG,'instagram.com/'+conf.instagram));
}
/* También los enlaces que Aura crea al responder. */
document.addEventListener('click',function(e){var a=conf&&e.target.closest&&e.target.closest('a[href]'); if(a) cambiar(a)},true);
function poner(e,t){ if(e&&t) e.textContent=t }
function portada(c){
  var p=(c.portadas||{})[id]; if(!p) return;
  var h=document.querySelector('.hero'); if(!h) return;
  poner(h.querySelector('h1'),p.titulo); poner(h.querySelector('p'),p.frase);
  if(/^[a-z]+$/.test(p.foto||'')) h.style.backgroundImage='linear-gradient(180deg,rgba(60,10,36,0) 35%,rgba(75,14,45,.93)),url(img/'+p.foto+'-640.webp)';
}
function cierre(c){
  var x=c.cierre||{}, all=document.querySelectorAll('.card a.btn[href="formulariocita.html"]'), a=all[all.length-1];
  if(!a) return;
  if(x.frase && a.previousSibling && a.previousSibling.nodeType===3) a.previousSibling.textContent=x.frase;
  poner(a,x.boton);
}
function testimonios(c){
  var l=c.testimonios||[], nota=document.querySelector('p.note');
  if(!l.length||!nota||id==='inicio'||document.getElementById('testimoniosPanel')) return;
  var s=document.createElement('section'); s.id='testimoniosPanel'; var h=document.createElement('h2'); h.textContent='Lo que cuentan'; s.appendChild(h);
  var r=document.createElement('div'); r.className='line'; s.appendChild(r);
  l.forEach(function(x){var d=document.createElement('div'); d.className='card'; var t=document.createElement('p'); t.textContent=x.texto; var n=document.createElement('b'); n.textContent=x.nombre; d.appendChild(t); d.appendChild(n); s.appendChild(d)});
  nota.parentNode.insertBefore(s,nota);
}
/* Aura: las respuestas del panel se usan SOLO cuando Aura no tiene una propia. No reemplaza ninguna. */
var mirando=false;
function sinTildes(t){return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function aura(c){
  var res=document.getElementById('resp'), q=document.getElementById('q');
  if(mirando||!res||!q||!(c.aura||[]).length) return; mirando=true;
  new MutationObserver(function(){
    var p=res.querySelector('p');
    if(!p||p.textContent.indexOf('Aquí solo puedo ayudarle')!==0) return;
    var escrito=' '+sinTildes(q.value).replace(/[^a-z0-9ñ]+/g,' ')+' ';
    var x=(c.aura||[]).filter(function(a){return a.palabras.split(',').some(function(w){w=sinTildes(w).replace(/[^a-z0-9ñ]+/g,' ').trim(); return w.length>2 && escrito.indexOf(' '+w+' ')>-1})})[0];
    if(!x) return;
    p.textContent=x.respuesta;
    try{ /* la misma voz que usa Aura en la guía */
      speechSynthesis.cancel(); var u=new SpeechSynthesisUtterance(x.respuesta), es=/es[-_](EC|US|MX|419|CO)/i, v=speechSynthesis.getVoices().find(function(z){return es.test(z.lang)});
      u.lang=v?v.lang:'es-US'; if(v) u.voice=v; u.pitch=1.05; speechSynthesis.speak(u)
    }catch(e){}
  }).observe(res,{childList:true});
}
function aplicar(c){
  conf=c;
  var m=document.querySelector('main'); if(!m) return;
  if((c.ocultas||[]).indexOf(id)>-1){
    [].forEach.call(document.body.children,function(x){ if(x.tagName!=='SCRIPT') x.style.display='none' });
    try{speechSynthesis.cancel()}catch(e){}
    var d=document.createElement('div'); d.id='oculta'; d.style.cssText='max-width:430px;margin:0 auto;padding:60px 24px;text-align:center;font:400 16px/1.6 Montserrat,system-ui,sans-serif;color:#2f2a2d';
    var p=document.createElement('p'); p.textContent='Esta guía no está disponible por ahora.';
    var a=document.createElement('a'); a.href='index.html'; a.textContent='Ir a la página principal'; a.style.cssText='display:inline-block;margin-top:14px;color:#a82f68;font-weight:700;padding:12px';
    d.appendChild(p); d.appendChild(a); document.body.appendChild(d); return;
  }
  [].forEach.call(document.querySelectorAll('a[href]'),cambiar);
  portada(c); cierre(c); testimonios(c); aura(c);
  if(c.aviso && !document.getElementById('avisoPanel')){
    var v=document.createElement('p'); v.id='avisoPanel'; v.setAttribute('role','note'); v.textContent=c.aviso;
    v.style.cssText='margin:0;padding:11px 16px;background:#f1dcb2;color:#4a3208;text-align:center;font:600 14px/1.45 Montserrat,system-ui,sans-serif';
    m.insertBefore(v,m.firstChild);
  }
}
try{var antes=JSON.parse(guardado('panel_publico')); if(antes) aplicar(antes)}catch(e){}
fetch(SCRIPT).then(function(r){return r.json()}).then(function(c){
  if(!c||!c.ok) return;
  var antes=guardado('panel_publico'), ahora=JSON.stringify(c);
  guardado('panel_publico',ahora);
  /* Si ya se había pintado algo distinto, se recarga para no dejar avisos o datos viejos. */
  if(antes && antes!==ahora && guardado('panel_publico')===ahora){ location.reload(); return }
  aplicar(c);
}).catch(function(){});
/* Una visita por página y por pestaña. No se envía ningún dato de la persona. */
if(!guardado('visto_'+id) && !guardado('panel_token')){
  guardado('visto_'+id,'1');
  fetch(SCRIPT,{method:'POST',keepalive:true,body:JSON.stringify({accion:'visita',pagina:id})}).catch(function(){});
}
})();
