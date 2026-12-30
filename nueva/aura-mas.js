/* AUROSANAX · Refuerzo de la Aura de las guías (30/12/2026). Solo AGREGA: actúa cuando la guía no tiene respuesta,
   en saludos sueltos y en frases de angustia. No cambia ningún tema ni respuesta de la guía. Para quitarlo: borrar su línea. */
(function(){
'use strict';
var q=document.getElementById('q'), res=document.getElementById('resp'), form=document.getElementById('fp');
if(!q||!res||!form) return;
var WA='https://wa.me/593984567660?text='+encodeURIComponent('Hola, vi una guía de la web y tengo una pregunta.');
function limpio(t){return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function decir(t){var s=window.speechSynthesis;if(!s||!window.SpeechSynthesisUtterance)return;s.cancel();var u=new SpeechSynthesisUtterance(t),es=/es[-_](EC|US|MX|419|CO)/i,v=s.getVoices().find(function(x){return es.test(x.lang)});u.lang=v?v.lang:'es-US';if(v)u.voice=v;u.pitch=1.05;s.speak(u)}
function mostrar(t,botones,urg){res.className=urg?'urg2':'';res.textContent='';var p=document.createElement('p');p.textContent=t;res.appendChild(p);
  (botones||[]).forEach(function(x){var a=document.createElement('a');a.className='btn'+(x[2]?' out':'');a.textContent=x[0];a.href=x[1];res.appendChild(a)});
  decir(t);try{res.scrollIntoView({block:'nearest'})}catch(e){}}
var ESCRIBIR=[['Escribir por WhatsApp',WA]], CITA=['Agendar mi cita','formulariocita.html'];
var ANGUSTIA=/(quiero morir|quiero morirme|me quiero morir|no quiero vivir|no tengo ganas de vivir|quitarme la vida|acabar con mi vida|terminar con mi vida|suicid|matarme|quiero hacerme dano)/;
var SALUDO=/^(hola|holi|ola|buenas|buenos dias|buenas tardes|buenas noches|hey)( (aura|doctora|doctorita|dra|doctor|buenos dias|buenas tardes|buenas noches))*$/;
var GRACIAS=/^(ok |listo |bueno )?((muchas|mil) )?gracias( (aura|doctora|doctorita|por todo|muy amable))*$/;
var ADIOS=/^(chao|adios|hasta luego|hasta pronto|nos vemos|bye)( (aura|doctora|gracias))*$/;
/* Preguntas del consultorio que las guías no tenían. */
var CASA=[
 [/donde (queda|quedan|estan|esta|atienden|se encuentran|se ubican)|direccion|ubicacion|como llego|como llegar|en que parte|en que lugar|que sector|consultorio queda/,'Estamos en el Edificio Ágora 21, en Guayaquil. Atendemos con cita previa. Si necesita la indicación exacta, escríbanos.',ESCRIBIR.concat([CITA])],
 [/horario|que dias (atienden|hay)|hasta que hora|fin de semana/,'Los días y horas disponibles se ven al reservar su cita.',[CITA]],
 [/cuanto (cobran|sale|vale|cuesta|es la consulta|esta la consulta)|a como (esta|sale)|que valor|precio|costo|tarifa/,'Los valores se los confirman por WhatsApp.',ESCRIBIR],
 [/seguro medico|aceptan seguro|con seguro|tarjeta de credito|con tarjeta|forma(s)? de pago|como (se )?paga|transferencia|diferido/,'Las formas de pago y los seguros se los confirman por WhatsApp.',ESCRIBIR],
 [/whatsapp|wasap|telefono|numero|hablar con (alguien|una persona|la doctora|secretaria)|contactar|contacto|llamar/,'Puede escribirnos por WhatsApp y con gusto la atendemos.',ESCRIBIR],
 [/quiero ir|donde la doctora|quiero una consulta|pedir consulta|necesito una consulta|quiero que me vean?/,'Con gusto. Puede reservar su atención aquí.',[CITA]],
 [/la doctora es|quien (es la doctora|atiende|me atiende)|como se llama la doctora|doctora o doctor|es mujer/,'La atiende la Dra. Aurora Andagoya, de Ginecología y Obstetricia.',[CITA]],
 [/quien eres|que eres|como te llamas|eres una persona|que puedes hacer|en que (me )?ayudas/,'Soy Aura, la asistente de AUROSANAX. Le ayudo con los temas de esta guía y con su cita. No soy médico.',[CITA]]
];
/* Faltas de escritura: se compara cómo suena la palabra (b/v, s/c/z, h, letras dobles). */
function son(w){return w.replace(/h/g,'').replace(/v/g,'b').replace(/z/g,'s').replace(/c([ei])/g,'s$1').replace(/ll/g,'y').replace(/qu([ei])/g,'k$1').replace(/(.)\1+/g,'$1')}
var PALABRAS={};('cicatrices cicatriz estrias verrugas verruga arrugas embarazada embarazo sesiones papanicolaou vacuna lactancia cesarea resequedad sequedad menopausia bochornos osteoporosis papiloma menstruacion relaciones sangrado resultado labioplastia incontinencia contracciones nauseas colicos picazon infeccion quiste ovario pechos huesos').split(' ').forEach(function(w){PALABRAS[son(w)]=w});
function unaLetra(a,b){if(Math.abs(a.length-b.length)>1)return false;var i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)}
function corregir(n){return n.split(' ').map(function(w){var s=son(w);if(PALABRAS[s])return PALABRAS[s];if(s.length<7)return w;for(var k in PALABRAS)if(k[0]===s[0]&&unaLetra(s,k))return PALABRAS[k];return w}).join(' ')}
var DICHOS=[[/no me baja/,'mi regla'],[/mal genio|cambios de humor/,'animo'],[/dar a luz/,'parto'],[/maquill/,'cuidado despues'],[/floj[ao]/,'flacidez'],[/va a doler/,'duele']];
var repitiendo=false;
form.addEventListener('submit',function(e){
  if(repitiendo) return;
  var escrito=q.value, n=limpio(escrito); if(!n) return;
  var fijo=null;
  if(ANGUSTIA.test(n)) fijo=['Siento mucho que esté pasando por esto. No tiene que pasarlo sin apoyo: llame ahora al 911 o pida a alguien de confianza que se quede con usted. Aquí también estamos: puede escribirnos por WhatsApp.',[['Llamar al 911','tel:911']].concat(ESCRIBIR),true];
  else if(SALUDO.test(n)) fijo=['¡Hola! Soy Aura. Cuénteme qué le gustaría saber de esta guía, o toque uno de los temas.'];
  else if(GRACIAS.test(n)) fijo=['Con mucho gusto. Aquí estoy si necesita algo más.'];
  else if(ADIOS.test(n)) fijo=['Que le vaya muy bien. Cuídese mucho.'];
  /* «¿Me puede hacer daño?» es una duda sobre el tratamiento, no una emergencia. */
  if(!fijo && /\b(puede|podria|va a) hacerme dano\b/.test(n)){q.value=n.replace(/hacerme dano/,'ser peligroso');setTimeout(function(){q.value=escrito},0)}
  if(fijo){e.preventDefault();e.stopImmediatePropagation();q.blur();mostrar(fijo[0],fijo[1],fijo[2]);return}
  setTimeout(function(){
    var p=res.querySelector('p');
    if(!p||p.textContent.indexOf('Aquí solo puedo ayudarle')!==0) return; /* ya tiene respuesta: no se toca */
    var c=CASA.filter(function(x){return x[0].test(n)})[0];
    if(c) return mostrar(c[1],c[2]);
    var otra=corregir(n); DICHOS.forEach(function(d){if(d[0].test(otra))otra+=' '+d[1]});
    if(otra!==n && window.__aura){repitiendo=true;try{window.speechSynthesis&&speechSynthesis.cancel();window.__aura(otra)}finally{repitiendo=false}}
  },0);
},true);
})();
