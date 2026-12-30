/* DATOS DEL MÉDICO O CENTRO · para usar el panel con otro médico se cambia SOLO este archivo.
   Aparte quedan: panel.webmanifest e iconos img/app-*.png (nombre e icono de la app) y las páginas de la web. */
window.MEDICO = {
  marca: 'AUROSANAX',
  profesional: 'la doctora',            /* o 'el doctor' */
  logo: 'img/logo.png',
  portada: 'img/obstetricia-640.webp',  /* foto de la pantalla de entrada */
  web: 'https://aurosanax.com/',
  paginas: [ /* pub: mensaje para estados; usa img/compartir-ID.jpg (enlace) e img/historia-ID.jpg (historias) · foto: la marca como guía (img/FOTO-640.webp) · b: true = todavía solo en borrador */
    {id:'principal', img:'portada', n:'Página principal', ruta:'', m:'Conozca AUROSANAX, centro de salud para la mujer:'},
    {id:'embarazo', pub:'¿Está esperando un bebé? Esta guía gratuita la acompaña paso a paso 💗', foto:'obstetricia', n:'Mi embarazo', ruta:'embarazo', m:'Te comparto esta guía para el embarazo. Explica clarito qué hacer en cada etapa:'},
    {id:'ginecologia', pub:'¿Tiene dudas sobre su salud íntima? Lea esta guía gratuita, clara y en confianza 💗', foto:'ginecologia', n:'Ginecología y prevención', ruta:'mujer', m:'Te comparto esta guía de salud de la mujer y prevención:'},
    {id:'menopausia', foto:'meno-consulta', n:'Menopausia', ruta:'meno', pub:'¿Bochornos o mal sueño? Lea esta guía gratuita sobre la menopausia 💗', m:'Te comparto esta guía sobre la menopausia. Explica clarito lo que uno siente y qué hacer:'},
    {id:'intima', foto:'intima-consulta', n:'Estética íntima', ruta:'intima', pub:'¿Sequedad, molestias o dudas íntimas? Lea esta guía gratuita, con total reserva 💗', m:'Te comparto esta guía de bienestar íntimo:'},
    {id:'vph', foto:'familiavph', n:'Vacuna del VPH', ruta:'vph', pub:'¿Tiene dudas sobre la vacuna del VPH? Lea esta guía gratuita, clara y en confianza 💗', m:'Te comparto esta guía sobre la vacuna del VPH. Explica clarito para quién es y qué esperar:'},
    {id:'papanicolaou', foto:'papanicolaou', n:'Papanicolaou', ruta:'pap', pub:'¿Ya se hizo su Papanicolaou? Lea esta guía gratuita, clara y en confianza 💗', m:'Te comparto esta guía sobre el Papanicolaou. Explica clarito cómo prepararse:'},
    {id:'laser-co2', foto:'co2-portada', b:true, n:'Láser CO₂', ruta:'nueva/co2', pub:'¿Cicatrices o estrías que le incomodan? Conozca el láser CO₂ en esta guía gratuita 💗', m:'Te comparto esta guía sobre el láser CO₂. Explica clarito para qué sirve y los cuidados:'},
    {id:'citas', img:'complementarios', n:'Formulario de atención', ruta:'formulariocita.html', m:'Puede reservar su atención aquí:'}
  ]
};
