/**
 * Abertura obrigatória ao entrar no site: "S\" no centro se abre em "SYNTROPIC STUDIO"
 * (a barra se endireita e vira o I), segura o nome e entrega a página. Portada do site "Em breve"
 * (Repositório/site-em-breve/index.html, função abertura()).
 * Roda num script inline no começo do <body>, antes da página pintar: cobre a tela em Ivory já no primeiro quadro.
 * Roda uma vez por visita (sessionStorage). Clique, Esc, Enter ou espaço pulam. Com movimento reduzido não aparece. React 19 ignora o nó extra no <body>.
 */
const css = `
.s-abre{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;cursor:pointer;background:#FAF9F5;color:#141413}
.s-abre .mk{font-family:"Newsreader",Georgia,serif;font-weight:500;font-variation-settings:"opsz" 60;letter-spacing:.012em;line-height:1;white-space:pre;font-size:clamp(24px,7vw,88px);display:flex;opacity:0}
.s-abre .mk span{display:inline-block;will-change:transform,opacity}
.s-abre .mk .mk-i{transform-origin:50% 50%}
@media (prefers-reduced-motion:reduce){.s-abre{display:none}}
`;

const js = `(function(){
  /* testes automáticos pulam com window.__semAbertura */
  if (window.__semAbertura || matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
  /* uma vez por visita: recarregar ou abrir outra aba na mesma sessão não repete a abertura */
  try { if (sessionStorage.getItem('s-abertura')) return; sessionStorage.setItem('s-abertura', '1'); } catch (e) {}
  var abre = document.createElement('syntropic-abertura');
  abre.className = 's-abre'; abre.setAttribute('aria-hidden', 'true');
  var mk = document.createElement('div'); mk.className = 'mk';
  var partes = ['S', 'YNTROP', 'I', 'C STUDIO'].map(function(t){
    var s = document.createElement('span'); s.textContent = t; mk.appendChild(s); return s;
  });
  abre.appendChild(mk); document.body.appendChild(abre);

  var anims = [], acabou = false;
  function A(el, kf, op){ var a = el.animate(kf, op); anims.push(a); return a; }
  function fim(){
    if (acabou) return; acabou = true;
    anims.forEach(function(a){ try { a.cancel(); } catch (e) {} });
    abre.remove();
  }
  abre.addEventListener('click', fim);
  addEventListener('keydown', function k(e){ if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { removeEventListener('keydown', k); fim(); } });
  /* segurança: se o navegador não desenhar quadros, a página aparece mesmo assim */
  setTimeout(function(){ if (!acabou && !document.hidden) fim(); }, 8000);

  var espera = new Promise(function(r){ setTimeout(r, 1800); });
  var fontes = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([fontes, espera]).then(function(){ if (!acabou) requestAnimationFrame(montar); }).catch(fim);

  function montar(){
    var S = partes[0], meio = partes[1], barra = partes[2], fimNome = partes[3];
    barra.className = 'mk-i';
    var rS = S.getBoundingClientRect(), rB = barra.getBoundingClientRect();
    var em = parseFloat(getComputedStyle(mk).fontSize);
    /* a barra é o próprio I da Newsreader inclinado: a largura ocupada vem da medida real da letra */
    var INCL = 'skewX(14.55deg) scaleY(1.15)', larguraBarra = rB.width + .2 * em;
    /* "S\\" juntos e centralizados; depois cada um desliza para o seu lugar no nome */
    var esq = innerWidth / 2 - (rS.width + larguraBarra) / 2;
    var dS = esq - rS.left, dB = esq + rS.width + (larguraBarra - rB.width) / 2 - rB.left;
    var ease = 'cubic-bezier(.65,0,.35,1)', T = 1500, D = 520;

    A(mk, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, delay: 150, easing: 'ease-out', fill: 'both' });
    A(S, [{ transform: 'translateX(' + dS + 'px)' }, { transform: 'none' }], { duration: D, delay: T, easing: ease, fill: 'both' });
    A(barra, [{ transform: 'translateX(' + dB + 'px) ' + INCL }, { transform: 'translateX(0px) skewX(0deg) scaleY(1)' }], { duration: D + 160, delay: T, easing: ease, fill: 'both' });
    [meio, fimNome].forEach(function(s){
      A(s, [{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: T + D * .72, easing: 'ease-out', fill: 'both' });
    });

    /* segura o nome completo e entrega a página */
    var sai = T + D + 1300;
    A(abre, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: sai, easing: 'ease-in-out', fill: 'forwards' })
      .onfinish = function(){ if (acabou) return; acabou = true; abre.remove(); };
    A(mk, [{ transform: 'none' }, { transform: 'translateY(-10px)' }], { duration: 500, delay: sai, easing: 'ease-in', fill: 'forwards' });
  }
})();`;

export function AberturaMarca() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script dangerouslySetInnerHTML={{ __html: js }} />
    </>
  );
}
