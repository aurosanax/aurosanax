/* Movimiento suave de la portada de las guías (30/12/2026). */
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var i=document.querySelector('.hero .foto'),t=document.querySelector('.hero .txt');if(!i||!t||!i.animate)return;
i.animate([{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:3200,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'});
t.animate([{opacity:0,transform:'translateY(70px) rotateX(22deg)'},{opacity:1,transform:'none'}],{duration:1400,delay:400,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});
addEventListener('scroll',function(){var y=Math.max(0,Math.min(scrollY*.35,140));i.style.translate='0 '+y+'px';i.style.clipPath='inset(0 0 '+y+'px 0)'},{passive:true});})();
