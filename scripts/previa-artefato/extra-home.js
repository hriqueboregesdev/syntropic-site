<script>
(function(){
  var h=document.querySelector('.v6-topo-barra'),uy=scrollY;
  function topo(){var y=scrollY;if(!h)return;if(y>60)h.setAttribute('data-rolou','true');else h.removeAttribute('data-rolou');
    var abre=document.querySelector('.v6-menu, .s-painel');if(y>Math.max(240,innerHeight*.6)&&!abre)h.setAttribute('data-escondido','true');else h.removeAttribute('data-escondido');}
  var cs=[...document.querySelectorAll('.v6-cascata')];
  function cai(){cs.forEach(function(c){var r=c.getBoundingClientRect(),vh=innerHeight;c.style.setProperty('--queda',Math.max(0,Math.min(1,(vh*.95-r.top)/(vh*.75))).toFixed(3))})}
  var reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;
  addEventListener('scroll',function(){topo();if(!reduz)cai()},{passive:true});topo();if(reduz)cs.forEach(function(c){c.style.setProperty('--queda','1')});else cai();
})();
</script>
