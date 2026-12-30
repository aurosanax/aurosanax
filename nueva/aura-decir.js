/* Aura no deletrea: antes de hablar cambia siglas y palabras en mayúsculas por cómo se dicen.
   Solo cambia lo que se oye; lo escrito en la página queda igual. */
(function(){
  var s=window.speechSynthesis; if(!s) return;
  var cambios=[
    [/\s*\((?:el\s+)?VPH\)(?=)/g,function(m,i,t){return /papiloma(\s+humano)?$/i.test(t.slice(0,i))?'':' (virus del papiloma)'}],
    [/\bVPH\b/g,'virus del papiloma'],
    [/l[áa]ser\s+(?:de\s+)?CO[₂2]/gi,'láser de dióxido de carbono'],
    [/\bCO[₂2](?![\wÁÉÍÓÚÑáéíóúñ])/g,'dióxido de carbono'],
    [/\bHIFU\b/g,'jifu'],
    [/\bOMS\b/g,'Organización Mundial de la Salud'],
    [/\bMSP\b/g,'Ministerio de Salud'],
    [/\bITS\b/g,'infecciones de transmisión sexual'],
    [/\bDIU\b/g,'diu'],
    [/\bDra\./g,'doctora'],
    [/\bDr\./g,'doctor']
  ];
  function arreglar(t){
    cambios.forEach(function(c){t=t.replace(c[0],c[1])});
    /* Una palabra toda en mayúsculas algunas voces la leen letra por letra. */
    return t.replace(/[A-ZÁÉÍÓÚÜÑ]{2,}/g,function(p){return p.toLowerCase()});
  }
  var hablar=s.speak.bind(s);
  s.speak=function(u){ if(u&&u.text) u.text=arreglar(u.text); hablar(u) };
  window.auraDecir=arreglar;
})();
