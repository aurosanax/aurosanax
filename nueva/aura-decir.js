/* Aura no deletrea: antes de hablar cambia siglas y palabras en mayúsculas por cómo se dicen.
   Solo cambia lo que se oye; lo escrito en la página queda igual. */
(function(){
  var s=window.speechSynthesis; if(!s) return;
  var cambios=[
    /* Como se dice en Ecuador, de corrido. */
    [/\bVPH\b/gi,'ve pe ache'], /* junto («vepeache») algunas voces lo leen en inglés */
    [/\bCO[₂2](?![\wÁÉÍÓÚÑáéíóúñ])/g,'ceodós'],
    [/\bHIFU\b/g,'jifu'],
    [/\bOMS\b/g,'Organización Mundial de la Salud'],
    [/\bMSP\b/g,'Ministerio de Salud'],
    [/\bITS\b/g,'infecciones de transmisión sexual'],
    [/\bDIU\b/g,'diu'],
    [/\b911\b/g,'nueve once'],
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
