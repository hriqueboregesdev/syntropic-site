<script>
(function(){
  var v=document.querySelector('.v6-vitrine');
  if(v){var abas=[...v.querySelectorAll('.v6-aba')],pc=[...v.querySelectorAll('.v6-navegador-tela img')],cel=[...v.querySelectorAll('.v6-celular-mock img')],
    leg=v.querySelector('.v6-vitrine-legenda strong'),end=v.querySelector('.v6-endereco'),i=0,t=0,pausa=false;
    function vai(n){i=n;[pc,cel].forEach(function(l){l.forEach(function(im,k){im.classList.toggle('is-on',k===n)})});
      abas.forEach(function(a,k){a.setAttribute('aria-selected',k===n)});var nome=abas[n].textContent.trim();leg.textContent=nome;end.textContent='Modelo · '+nome;
      clearTimeout(t);if(!pausa)t=setTimeout(function(){vai((i+1)%abas.length)},7000);}
    abas.forEach(function(a,k){a.addEventListener('click',function(){vai(k)})});
    v.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){pausa=true;clearTimeout(t)}});v.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){pausa=false;vai(i)}});vai(0);}
  var tl=document.querySelector('.v6-tempo');
  function mede(){if(!tl)return;var r=tl.getBoundingClientRect();tl.style.setProperty('--progresso',Math.max(0,Math.min(1,(innerHeight*.6-r.top)/r.height)).toFixed(3));}
  addEventListener('scroll',mede,{passive:true});mede();
  var els=[...document.querySelectorAll('[data-revela]')];els.forEach(function(e){e.classList.remove('is-in')});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('v6-js');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});
    els.forEach(function(e){io.observe(e)});}
  document.querySelectorAll('.v6-card-luz').forEach(function(c){c.addEventListener('pointermove',function(ev){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(ev.clientX-r.left)+'px');c.style.setProperty('--my',(ev.clientY-r.top)+'px')})});
})();
</script>