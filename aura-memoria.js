/* AUROSANAX · Aura · MEMORIA CORTA (21/12/2026)
   Recuerda de qué servicio se está hablando para entender «¿y cuánto cuesta?», «¿y duele?», «quiero agendar».
   Solo actúa con esas preguntas cortas completas: cualquier otra frase queda igual que antes.
   Vive en la memoria de la página (no guarda nada en el teléfono) y se olvida a los 5 minutos. */
(function(g){
  var NOMBRES={'ecografia':'la ecografía','ecografia-ginecologica':'la ecografía ginecológica','control-prenatal':'el control prenatal',
    'parto-cesarea':'el parto o la cesárea','cesarea-recuperacion':'la cesárea','cesarea-miedo':'la cesárea','cesarea-anestesia':'la cesárea','cesarea-herida':'la cesárea',
    'papanicolaou':'el Papanicolaou','colposcopia':'la colposcopía','chequeo':'el chequeo ginecológico','diu':'el DIU','anticonceptivos':'los anticonceptivos',
    'mamografia':'la mamografía','mastologia':'la consulta de mamas','laser-intimo':'el láser íntimo','incontinencia':'el tratamiento de incontinencia','laser-sesiones':'el láser íntimo',
    'labioplastia':'la labioplastia','prp':'el plasma (PRP)','sueroterapia':'la sueroterapia','ozono':'el ozono','capilar':'el tratamiento capilar',
    'vacuna-vph':'la vacuna del VPH','nutricion':'la consulta de nutrición','pediatria':'la consulta de pediatría','vacunas-ninos':'las vacunas para niños','fertilidad':'la consulta de fertilidad'};
  /* temas que no cambian de qué se está hablando */
  var NEUTROS=['precio','pago','seguros','contacto','duracion-consulta','agendar','horario','ubicacion','primera-consulta','acompanante'];
  /* palabra que el agendado de Aura ya reconoce, para preseleccionar el servicio */
  function claveCita(id){
    if(/^(ecografia|control-prenatal|parto-cesarea|cesarea)/.test(id) && id!=='ecografia-ginecologica') return 'embarazo';
    if(/^(laser|incontinencia)/.test(id)) return 'laser';
    if(id==='colposcopia') return 'colposcopia';
    if(id==='vacuna-vph') return 'vph';
    if(/^(pediatria|vacunas-ninos)$/.test(id)) return 'pediatria';
    if(/^(sueroterapia|ozono)$/.test(id)) return 'suero';
    if(/^(prp|labioplastia|capilar)$/.test(id)) return 'estetica';
    if(/^(papanicolaou|chequeo|diu|anticonceptivos|mamografia|mastologia|ecografia-ginecologica|fertilidad)$/.test(id)) return 'ginecologia';
    return '';
  }
  var PRE='^(?:(?:y|pero|entonces|ah|ok|oye|aura|doctora) )*';
  var FIN='(?: por favor| porfa| aura)?$';
  function re(x){ return new RegExp(PRE+'(?:'+x+')'+FIN); }
  var PRECIO=re('(?:cuanto (?:cuesta|vale|sale|es|cobran|esta)|que precio tiene|(?:el )?(?:precio|valor|costo))(?: eso| esa| ese)?');
  var DOLOR=/^(?:(?:ah|ok|oye|aura|doctora) )*(?:(?:y|pero|entonces) (?:eso |esa |ese )?duele(?: eso)?|(?:eso|esa|ese) duele|duele eso)(?: por favor| aura)?$/;
  var TIEMPO=re('cuanto (?:dura|demora|tarda)(?: eso| la recuperacion)?|(?:como es )?la recuperacion');
  var CITA=re('(?:(?:quiero|quisiera|puedo|me gustaria) )?(?:agendar(?:lo|la)?|reservar)(?: eso| una cita| cita)?(?: para eso)?|(?:quiero|quisiera) (?:una )?cita para eso');
  var LASER=['laser-intimo','incontinencia','laser-sesiones'];
  var CESAREA=['parto-cesarea','cesarea-recuperacion','cesarea-miedo','cesarea-anestesia','cesarea-herida'];
  var tema=null, hora=0;
  function vivo(){ if(tema && Date.now()-hora>300000) tema=null; return tema; }
  function deBase(id){ return (g.AURA_BASE||[]).filter(function(b){ return b.id===id; })[0]||null; }
  function copia(a,b){ var o={}, k; for(k in a) o[k]=a[k]; for(k in b) o[k]=b[k]; return o; }
  g.AuraMemoria={
    /* n = pregunta normalizada, r = lo que entendió el motor */
    aplicar:function(n,r){
      var t=vivo(); if(!t || (r&&(r.urgente||r.saludo))) return r;
      if(PRECIO.test(n)){ var p=deBase('precio'); if(!p) return r;
        return copia(p,{s:t.s, r:'Sobre '+NOMBRES[t.id]+': '+p.r.charAt(0).toLowerCase()+p.r.slice(1), memoria:true}); }
      var dolor=DOLOR.test(n), tiempo=!dolor&&TIEMPO.test(n), destino=null;
      if((dolor||tiempo) && LASER.indexOf(t.id)>=0) destino='laser-sesiones';
      else if(CESAREA.indexOf(t.id)>=0) destino=dolor?'cesarea-anestesia':(tiempo?'cesarea-recuperacion':null);
      if(destino){ var d=deBase(destino); if(d) return copia(d,{memoria:true}); }
      if(CITA.test(n)){ var a=deBase('agendar'); if(a) return copia(a,{s:t.s, memoria:true, cita:claveCita(t.id)}); }
      return r;
    },
    /* r = la respuesta que Aura va a dar */
    anotar:function(r){
      if(r && !r.urgente && !r.dudas && NOMBRES[r.id]){ tema={id:r.id, s:r.s==='-'?'':r.s}; hora=Date.now(); return; }
      if(r && NEUTROS.indexOf(r.id)>=0){ if(tema) hora=Date.now(); return; }
      tema=null;
    },
    olvidar:function(){ tema=null; }
  };
})(typeof window!=='undefined'?window:globalThis);
