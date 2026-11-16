import{a as gsap,n as reduzMov}from"./movimento.Ber3DqWY.js";
/* Vídeo da hero em loop, robusto no iOS e Android:
   - muted/playsinline como propriedade e atributo (exigência do autoplay no iOS)
   - vertical no celular em pé, 720p deitado, 1080p em telas grandes
   - se o autoplay for bloqueado (Modo de Pouca Energia), começa no 1º toque/rolagem
   - pausa fora da tela/aba escondida e retoma ao voltar; loop garantido */
var sec=document.querySelector("[data-abertura]");
if(sec){
  const v=sec.querySelector("[data-video]");
  const retrato=matchMedia("(orientation: portrait)").matches,larg=Math.max(innerWidth,innerHeight);
  const economia=navigator.connection?.saveData===!0;
  v.muted=!0;v.defaultMuted=!0;v.playsInline=!0;v.loop=!0;
  v.setAttribute("muted","");v.setAttribute("playsinline","");v.setAttribute("webkit-playsinline","");v.setAttribute("loop","");
  v.preload="auto";
  v.src=(retrato&&innerWidth<1100)?v.dataset.v:(economia||larg<1500?v.dataset.m:v.dataset.h);
  let visivel=!0;
  const tocar=()=>{if(!visivel||document.hidden||!v.paused)return;const p=v.play();p&&p.catch(()=>{})};
  v.addEventListener("playing",()=>v.classList.add("pronto"),{once:!0});
  v.addEventListener("loadeddata",tocar);
  v.addEventListener("canplay",tocar);
  /* reforço do loop: alguns navegadores param no fim mesmo com loop */
  v.addEventListener("ended",()=>{v.currentTime=0;tocar()});
  tocar();
  const gestos=["touchstart","pointerdown","keydown","scroll","wheel"];
  const noGesto=()=>{tocar();if(!v.paused)gestos.forEach(e=>removeEventListener(e,noGesto,!0))};
  gestos.forEach(e=>addEventListener(e,noGesto,{capture:!0,passive:!0}));
  new IntersectionObserver(([e])=>{visivel=e.isIntersecting;visivel?tocar():v.pause()},{threshold:.05}).observe(sec);
  document.addEventListener("visibilitychange",()=>document.hidden?v.pause():tocar());
  addEventListener("pageshow",ev=>{ev.persisted&&tocar()});
  if(!reduzMov){
    gsap.timeline({scrollTrigger:{trigger:sec,start:"top top",end:"bottom top",scrub:!0}})
      .fromTo(sec.querySelector("[data-moldura]"),{clipPath:"inset(0px 0px 0px 0px round 0px 0px 32px 32px)"},{clipPath:"inset(14px 10px 0px 10px round 32px 32px 32px 32px)",ease:"none"},0)
      .to(v,{scale:1.12,ease:"none"},0)
      .to(sec.querySelector("[data-conteudo]"),{yPercent:-14,opacity:0,ease:"power1.in"},0);
  }
}
