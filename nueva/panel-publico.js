/* Aplica en las páginas lo que se configura en el panel. Sin script, o si no responde, no cambia nada. */
(function(){
'use strict';
var SCRIPT=window.PANEL_SCRIPT; if(!SCRIPT) return;
var WA='593984567660', IG='aurosanax';
var archivo=location.pathname.split('/').pop()||'index.html';
var id={'index.html':'inicio','mi-embarazo.html':'embarazo','guia-ginecologia.html':'ginecologia','guia-menopausia.html':'menopausia','guia-estetica-intima.html':'intima'}[archivo];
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
  if(c.aviso && !document.getElementById('avisoPanel')){
    var v=document.createElement('p'); v.id='avisoPanel'; v.setAttribute('role','note'); v.textContent=c.aviso;
    v.style.cssText='margin:0;padding:11px 16px;background:#f1dcb2;color:#4a3208;text-align:center;font:600 14px/1.45 Montserrat,system-ui,sans-serif';
    m.insertBefore(v,m.firstChild);
  }
}
try{var antes=JSON.parse(guardado('panel_publico')); if(antes) aplicar(antes)}catch(e){}
fetch(SCRIPT).then(function(r){return r.json()}).then(function(c){ if(c&&c.ok){ guardado('panel_publico',JSON.stringify(c)); aplicar(c) } }).catch(function(){});
/* Una visita por página y por pestaña. No se envía ningún dato de la persona. */
if(!guardado('visto_'+id) && !guardado('panel_token')){
  guardado('visto_'+id,'1');
  fetch(SCRIPT,{method:'POST',keepalive:true,body:JSON.stringify({accion:'visita',pagina:id})}).catch(function(){});
}
})();
