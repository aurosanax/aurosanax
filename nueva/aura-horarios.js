/* AUROSANAX · Aura · LECTURA DE HORARIOS LIBRES 1.0 (04/12/2026) · BORRADOR
   SOLO LECTURA: usa la misma consulta pública que el formulario de citas (auroCitaWebInicio).
   No guarda, no cambia ni borra nada en el ERP. */
(function(){
  var API='https://script.google.com/macros/s/AKfycbxaB6gz0bXnLnCKOBwEU8jGhRGqrql2o83OeG5_xc6ijnnEoG9L9_v9sMgK5OphMs7mow/exec';
  var memo=null, memoT=0;
  function iso(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  function hora(v){
    if(v===null||v===undefined) return '';
    if(typeof v==='number'){ var t=Math.round(v*1440); return String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0'); }
    var s=String(v).trim(); if(!s) return '';
    if(/^1899-12-3[01] \d{2}:\d{2}/.test(s)) return s.slice(11,16);
    if(s.indexOf('T')>=0){ var d=new Date(s); if(!isNaN(d)) return String(d.getUTCHours()).padStart(2,'0')+':'+String(d.getUTCMinutes()).padStart(2,'0'); }
    if(/^\d:\d{2}$/.test(s)) return '0'+s;
    if(/^\d{1,2}:\d{2}/.test(s)){ var p=s.split(':'); return p[0].padStart(2,'0')+':'+p[1].slice(0,2); }
    return s;
  }
  function vigente(f,h){ var hoy=iso(new Date()); if(!f||f<hoy) return false; if(f>hoy) return true; var m=/^(\d{2}):(\d{2})$/.exec(h); if(!m) return false; var n=new Date(); return (+m[1])*60+(+m[2]) > n.getHours()*60+n.getMinutes(); }
  var DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'], MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  function diaBonito(f){ var p=f.split('-'), d=new Date(+p[0],+p[1]-1,+p[2]), hoy=new Date(), man=new Date(); man.setDate(hoy.getDate()+1);
    if(f===iso(hoy)) return 'hoy'; if(f===iso(man)) return 'mañana'; return DIAS[d.getDay()]+' '+d.getDate()+' de '+MESES[d.getMonth()]; }
  function cargar(){
    if(memo && Date.now()-memoT<120000) return Promise.resolve(memo);
    return fetch(API+'?accion=auroCitaWebInicio&t='+Date.now()).then(function(r){ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); }).then(function(r){
      if(!r||r.success!==true||!Array.isArray(r.disponibilidad)) throw new Error('respuesta no válida');
      var meds={}; (r.medicos||[]).forEach(function(m){ var e=String(m.estado||'Activo').trim().toLowerCase(); if(e==='activo'||e==='') meds[String(m.id_medico||'').trim()]=((m.nombres||'')+' '+(m.apellidos||'')).trim()||m.nombre_completo||m.nombre||''; });
      var libres=r.disponibilidad.map(function(d){ return {fecha:String(d.fecha||'').slice(0,10), hora:hora(d.hora_inicio), hora_fin:hora(d.hora_fin), id_medico:String(d.id_medico||'').trim(), id_disponibilidad:d.id_disponibilidad||'', estado:String(d.estado||'').trim().toLowerCase()}; })
        .filter(function(d){ return d.estado==='disponible' && (!Object.keys(meds).length || meds[d.id_medico]!==undefined) && vigente(d.fecha,d.hora); })
        .sort(function(a,b){ return (a.fecha+a.hora).localeCompare(b.fecha+b.hora); });
      libres.forEach(function(d){ d.dia=diaBonito(d.fecha); d.medico=meds[d.id_medico]||''; });
      memo={libres:libres, medicos:meds, servicios:r.servicios_por_medico||null}; memoT=Date.now(); return memo;
    });
  }
  /* próximos días con horas: [{fecha, dia, horas:[...]}] */
  function proximos(nDias, nHoras){ return cargar().then(function(m){ var out=[], idx={};
    m.libres.forEach(function(d){ if(!(d.fecha in idx)){ if(out.length>=(nDias||3)) return; idx[d.fecha]=out.length; out.push({fecha:d.fecha, dia:d.dia, horas:[]}); } var g=out[idx[d.fecha]]; if(g.horas.length<(nHoras||4)) g.horas.push(d); });
    return out; }); }
  window.AuraHorarios={cargar:cargar, proximos:proximos, _diaBonito:diaBonito};
})();
