<script>
(function(){
  var h=document.querySelector('.v6-topo-barra'),uy=scrollY;
  function topo(){var y=scrollY;if(!h)return;if(y>60)h.setAttribute('data-rolou','true');else h.removeAttribute('data-rolou');
    var abre=document.querySelector('.v6-menu, .s-painel');if(y>8&&!abre)h.setAttribute('data-escondido','true');else h.removeAttribute('data-escondido');}
  var cs=[...document.querySelectorAll('.v6-cascata')];
  function cai(){cs.forEach(function(c){var r=c.getBoundingClientRect(),vh=innerHeight;c.style.setProperty('--queda',Math.max(0,Math.min(1,(vh*.95-r.top)/(vh*.75))).toFixed(3))})}
  var reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;
  addEventListener('scroll',function(){topo();if(!reduz)cai()},{passive:true});topo();if(reduz)cs.forEach(function(c){c.style.setProperty('--queda','1')});else cai();
})();
</script>
<script>
/* celular da vitrine (18/11/2026): --p acompanha a rolagem, como o useProgressoRolagem da home */
(function(){var els=[...document.querySelectorAll('[data-progresso]')];if(!els.length)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.style.setProperty('--p','.5')});return;}
  function mede(){var vh=innerHeight;els.forEach(function(e){var r=e.getBoundingClientRect();e.style.setProperty('--p',Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height))).toFixed(3))})}
  addEventListener('scroll',mede,{passive:true});addEventListener('resize',mede);mede();})();
</script>
<script>
/* destaque que acompanha o mouse nos menus (18/11/2026), igual ao destaque-menu.ts do site */
(function(){var L='.v6-painel-link, .v6-menu-link';
  function pos(l){var c=l.closest('[data-destaque]');if(!c)return;var f=c.querySelector(':scope > .v6-destaque');if(!f)return;
    var rc=c.getBoundingClientRect(),rl=l.getBoundingClientRect(),p=!f.classList.contains('on');if(p)f.style.transition='none';
    f.style.width=rl.width+'px';f.style.height=rl.height+'px';f.style.transform='translate('+(rl.left-rc.left)+'px,'+(rl.top-rc.top)+'px)';
    if(p){void f.offsetWidth;f.style.transition='';}f.classList.add('on');}
  var raf=0;function sobre(e){if(e.pointerType!=='mouse')return;var l=e.target.closest&&e.target.closest(L);if(!l||raf)return;raf=requestAnimationFrame(function(){raf=0;pos(l);});}
  document.addEventListener('pointerover',sobre);document.addEventListener('pointermove',sobre);
  document.addEventListener('pointerout',function(e){var c=e.target.closest&&e.target.closest('[data-destaque]');if(!c||(e.relatedTarget&&c.contains(e.relatedTarget)))return;var f=c.querySelector(':scope > .v6-destaque');if(f)f.classList.remove('on');});
  document.addEventListener('focusin',function(e){var l=e.target.closest&&e.target.closest(L);if(l)pos(l);});})();
</script>
<script>
/* abas de "Dentro do site" na página de Serviço (18/11/2026), igual ao AbasSite do site */
(function(){document.querySelectorAll('[data-abas]').forEach(function(r){
  var abas=[...r.querySelectorAll('[role=tab]')],pain=[...r.querySelectorAll('[role=tabpanel]')],at=0,parou=false,vis=false;
  function vai(i){at=i;abas.forEach(function(a,k){a.setAttribute('aria-selected',k===i?'true':'false');a.tabIndex=k===i?0:-1;});pain.forEach(function(p,k){p.hidden=k!==i;});}
  abas.forEach(function(a,i){a.addEventListener('click',function(){parou=true;r.setAttribute('data-parou','true');vai(i);});});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  new IntersectionObserver(function(es){vis=es[0].isIntersecting;},{threshold:.3}).observe(r);
  setInterval(function(){if(!parou&&vis)vai((at+1)%abas.length);},6000);});})();
</script>
<script>
/* "pensando" da coleção na aba Modelos e do Em breve de Serviço: o mesmo pensando.ts do site, transpilado */
(function(){/**
 * "Pensando" dos cartões "Em breve" da coleção (aba Modelos, 18/11/2026). Pedido do Henrique: algo vivo e aleatório,
 * como o Claude e o Gemini pensando. Cada cartão tem três bolinhas numa coreografia própria (luz, gangorra, onda, conta, respira) e uma frase que troca sozinha.
 * Também usado na seção "Em breve" da página de Serviço (19/11/2026), com frases próprias de cada serviço.
 * Os tempos e valores são sorteados a cada passo, então nunca se repete igual. Espelhado em scripts/previa-artefato/extra-home.js.
 */
const FRASES = [
    "Pensando no próximo ramo…", "Escolhendo as cores…", "Desenhando a abertura…", "Testando no celular…",
    "Ajustando os detalhes…", "Escrevendo os textos…", "Separando as fotos…", "Afinando a tipografia…",
];
const sorteia = (min, max) => min + Math.random() * (max - min);
function ligaPensando() {
    const cartoes = [...document.querySelectorAll("[data-pensa]")];
    if (!cartoes.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return () => { };
    const timers = [];
    const repete = (fn, min, max) => {
        const passo = () => { fn(); timers.push(window.setTimeout(passo, sorteia(min, max))); };
        timers.push(window.setTimeout(passo, sorteia(0, max)));
    };
    cartoes.forEach((c) => {
        const frase = c.querySelector("[data-pensa-frase]");
        /* cada cartão pode trazer as próprias frases em data-frases (separadas por "|"); sem isso, valem as dos modelos */
        const lista = c.dataset.frases ? c.dataset.frases.split("|") : FRASES;
        if (frase) {
            let atual = frase.textContent ?? "";
            repete(() => {
                let nova = atual;
                while (nova === atual && lista.length > 1)
                    nova = lista[Math.floor(Math.random() * lista.length)];
                atual = nova;
                frase.classList.add("troca");
                timers.push(window.setTimeout(() => { frase.textContent = nova; frase.classList.remove("troca"); }, 280));
            }, 2400, 4200);
        }
        /* bolinhas: a coreografia é só CSS; aqui só sorteamos um ritmo levemente diferente para cada cartão (uma vez) */
        c.style.setProperty("--vel", `${sorteia(.9, 1.15).toFixed(2)}`);
    });
    return () => timers.forEach((t) => clearTimeout(t));
}

ligaPensando();})();
</script>

<script>
/* campo da sintropia da aba Sobre (19/11/2026): o mesmo sintropia-campo.ts do site, transpilado */
(function(){const suave = (t) => t * t * (3 - 2 * t);
const limita = (v) => Math.min(1, Math.max(0, v));
function ligaSintropia() {
    const campos = [...document.querySelectorAll("[data-sintropia]")];
    if (!campos.length)
        return () => { };
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const limpezas = [];
    campos.forEach((campo) => {
        const area = campo.querySelector(".sb-campo-area");
        if (!area)
            return;
        const pontos = [...area.querySelectorAll(".sb-ponto")].map((el) => {
            const n = (k) => Number(el.dataset[k] ?? 0);
            return { el, x0: n("x0"), y0: n("y0"), x1: n("x1"), y1: n("y1"), d: n("d"), s0: n("s0"), sw: n("sw"), f1: n("f1"), f2: n("f2"), ph: n("ph") };
        });
        let alvo = reduz ? 1 : 0, atual = alvo, lado = area.clientWidth, raf = 0, visivel = false;
        const progresso = () => {
            const r = campo.getBoundingClientRect(), vh = window.innerHeight;
            const inicio = vh * 0.92, fim = vh * 0.6 - r.height / 2; // do topo entrando por baixo até o painel quase no meio da tela
            return limita((inicio - r.top) / (inicio - fim));
        };
        const desenha = (tempo) => {
            raf = 0;
            if (!reduz) {
                alvo = progresso();
                atual += (alvo - atual) * 0.08;
                if (Math.abs(alvo - atual) < 0.0005)
                    atual = alvo;
            }
            const tz = tempo / 1000, px = lado / 100;
            campo.style.setProperty("--p", atual.toFixed(4));
            campo.classList.toggle("em-ordem", atual > 0.97);
            for (const p of pontos) {
                const e = suave(limita((atual - p.d) / 0.7));
                const dx = p.x1 - p.x0, dy = p.y1 - p.y0, curva = Math.sin(Math.PI * e) * p.sw; // desvio para o lado: o caminho é uma curva
                const flut = reduz ? 0 : 6 * (1 - e); // a flutuação some quando o ponto chega
                const x = (p.x0 + dx * e - dy * curva) * px + Math.sin(tz * p.f1 + p.ph) * flut;
                const y = (p.y0 + dy * e + dx * curva) * px + Math.cos(tz * p.f2 + p.ph * 1.7) * flut;
                p.el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) translate(-50%, -50%)`;
                p.el.style.width = `${(p.s0 + (10 - p.s0) * e).toFixed(2)}px`;
            }
            if (visivel && !reduz)
                raf = requestAnimationFrame(desenha);
        };
        const io = new IntersectionObserver(([en]) => {
            visivel = en.isIntersecting;
            if (visivel && !raf)
                raf = requestAnimationFrame(desenha);
        });
        io.observe(campo);
        const aoRedimensionar = () => { lado = area.clientWidth; if (!raf)
            raf = requestAnimationFrame(desenha); };
        window.addEventListener("resize", aoRedimensionar);
        campo.classList.add("com-js");
        desenha(performance.now());
        limpezas.push(() => { io.disconnect(); window.removeEventListener("resize", aoRedimensionar); if (raf)
            cancelAnimationFrame(raf); });
    });
    return () => limpezas.forEach((f) => f());
}

ligaSintropia();})();
</script>

<script>
/* painel da mensagem da aba Contato (19/11/2026): o mesmo mensagem.ts do site, transpilado */
(function(){/**
 * Painel "monte a sua mensagem" da aba Contato (teste 19/11/2026). A pessoa escolhe o que precisa e o ramo; o balão mostra
 * a mensagem pronta e o botão abre a conversa com esse texto. Não é formulário: nada é enviado ao site nem guardado.
 * Ao trocar uma opção, o balão mostra "digitando" (três pontos) por um instante e então o texto novo.
 * Código puro de DOM, para o site e a prévia usarem o mesmo arquivo.
 */
const PRECISA = {
    "site-novo": "quero um site novo",
    "melhorar": "quero melhorar o site que já tenho",
    "google": "quero aparecer melhor no Google",
    "outra": "quero conversar sobre um projeto",
};
const RAMO = {
    "alimentacao": "de alimentação",
    "saude": "da área da saúde",
    "beleza": "de beleza",
    "servicos": "de serviços",
    "comercio": "de comércio",
    "outro": "",
};
const PADRAO = "Olá! Vim pelo site da Syntropic Studio e quero conversar sobre a minha empresa.";
function textoDaMensagem(precisa, ramo) {
    if (!precisa && !ramo)
        return PADRAO;
    const empresa = ramo && RAMO[ramo] ? `Tenho uma empresa ${RAMO[ramo]}` : "Tenho uma empresa";
    return `Olá! ${empresa} e ${PRECISA[precisa ?? "outra"] ?? PRECISA.outra}.`;
}
function ligaMensagem() {
    const raiz = document.querySelector("[data-mensagem]");
    if (!raiz)
        return () => { };
    const balao = raiz.querySelector("[data-mensagem-balao]");
    const texto = raiz.querySelector("[data-mensagem-texto]");
    const link = raiz.querySelector("[data-mensagem-link]");
    const base = link?.dataset.base ?? "";
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let espera = 0;
    const escolhido = (nome) => raiz.querySelector(`input[name="${nome}"]:checked`)?.value;
    const atualiza = (animar) => {
        const t = textoDaMensagem(escolhido("precisa"), escolhido("ramo"));
        if (link)
            link.href = `${base}?text=${encodeURIComponent(t)}`;
        window.clearTimeout(espera);
        if (!animar || reduz || !balao || !texto) {
            if (texto)
                texto.textContent = t;
            balao?.classList.remove("digitando");
            return;
        }
        balao.classList.add("digitando");
        espera = window.setTimeout(() => { texto.textContent = t; balao.classList.remove("digitando"); }, 520);
    };
    const aoMudar = (e) => { if (e.target.matches("input[type=radio]"))
        atualiza(true); };
    raiz.addEventListener("change", aoMudar);
    atualiza(false);
    return () => { raiz.removeEventListener("change", aoMudar); window.clearTimeout(espera); };
}

ligaMensagem();})();
</script>

<script>
/* monte o seu plano (Serviço, 19/11/2026): o mesmo plano.ts do site, transpilado */
(function(){const reais = (n) => `R$ ${n.toLocaleString("pt-BR")}`;
function ligaPlano() {
    const raiz = document.querySelector("[data-plano]");
    if (!raiz)
        return () => { };
    const pacotes = JSON.parse(raiz.dataset.pacotes ?? "[]");
    const caixas = [...raiz.querySelectorAll('input[name="servico"]')];
    const mensal = raiz.querySelector('input[name="mensal"]');
    const valorMensal = Number(mensal?.dataset.valor ?? 0);
    const q = (s) => raiz.querySelector(s);
    const lista = q("[data-plano-itens]");
    const vazio = q("[data-plano-vazio]");
    const linhaPacote = q("[data-plano-pacote]");
    const total = q("[data-plano-total]");
    const totalBarra = q("[data-plano-total-barra]");
    const linhaMensal = q("[data-plano-mensal]");
    const notaMensal = q("[data-plano-nota-mensal]");
    const briefing = q("[data-plano-briefing]");
    const whats = q("[data-plano-whats]");
    const baseWhats = whats?.dataset.base ?? "";
    const atualiza = () => {
        const escolhidos = caixas.filter((c) => c.checked);
        const ids = escolhidos.map((c) => c.value);
        const soma = escolhidos.reduce((t, c) => t + Number(c.dataset.valor), 0);
        const pacote = pacotes.find((p) => p.servicos.length === ids.length && p.servicos.every((id) => ids.includes(id)));
        const valor = pacote ? pacote.valor : soma;
        const temSite = ids.includes("site");
        // a assistência acompanha o site: sem site, ela fica desligada
        if (mensal) {
            mensal.disabled = !temSite;
            if (!temSite)
                mensal.checked = false;
        }
        notaMensal?.toggleAttribute("hidden", temSite);
        const comMensal = !!mensal?.checked;
        raiz.querySelectorAll("[data-plano-preset]").forEach((b) => {
            const alvo = (b.dataset.planoPreset ?? "").split(",");
            b.setAttribute("aria-pressed", String(alvo.length === ids.length && alvo.every((id) => ids.includes(id))));
        });
        if (lista) {
            lista.replaceChildren(...escolhidos.map((c) => {
                const li = document.createElement("li");
                const nome = document.createElement("span");
                nome.textContent = c.dataset.nome ?? c.value;
                const preco = document.createElement("span");
                preco.textContent = reais(Number(c.dataset.valor));
                li.append(nome, preco);
                return li;
            }));
        }
        vazio?.toggleAttribute("hidden", ids.length > 0);
        if (linhaPacote) {
            linhaPacote.toggleAttribute("hidden", !pacote);
            if (pacote)
                linhaPacote.textContent = `Pacote ${pacote.nome}: você economiza ${reais(soma - pacote.valor)}`;
        }
        if (total)
            total.textContent = ids.length ? reais(valor) : "R$ 0";
        if (totalBarra)
            totalBarra.textContent = (ids.length ? reais(valor) : "R$ 0") + (comMensal ? ` + ${reais(valorMensal)}/mês` : "");
        linhaMensal?.toggleAttribute("hidden", !comMensal);
        if (linhaMensal && comMensal)
            linhaMensal.textContent = `+ ${reais(valorMensal)} por mês de assistência`;
        const nomes = escolhidos.map((c) => c.dataset.nome ?? c.value);
        const descricao = pacote ? `o pacote ${pacote.nome} (${nomes.join(", ")})` : nomes.join(", ");
        const texto = ids.length
            ? `Olá! Montei um plano no site da Syntropic: ${descricao}, total de ${reais(valor)}${comMensal ? ` e a assistência mensal de ${reais(valorMensal)}` : ""}. Quero conversar sobre ele.`
            : "Olá! Quero ajuda para montar o plano certo para a minha empresa.";
        if (whats)
            whats.href = `${baseWhats}?text=${encodeURIComponent(texto)}`;
        if (briefing) {
            const p = new URLSearchParams();
            if (ids.length)
                p.set("servicos", ids.join(","));
            if (comMensal)
                p.set("mensal", "1");
            briefing.href = `/briefing${p.toString() ? `?${p}` : ""}`;
            briefing.toggleAttribute("aria-disabled", !ids.length);
            briefing.classList.toggle("desligado", !ids.length);
        }
    };
    const aoMudar = (e) => { if (e.target.matches("input"))
        atualiza(); };
    const aoClicar = (e) => {
        const b = e.target.closest("[data-plano-preset]");
        if (b) {
            const alvo = (b.dataset.planoPreset ?? "").split(",");
            caixas.forEach((c) => { c.checked = alvo.includes(c.value); });
            atualiza();
            return;
        }
        const a = e.target.closest("[data-plano-briefing]");
        if (a && a.hasAttribute("aria-disabled"))
            e.preventDefault(); // nada marcado: o botão não leva a lugar nenhum
    };
    raiz.addEventListener("change", aoMudar);
    raiz.addEventListener("click", aoClicar);
    atualiza();
    return () => { raiz.removeEventListener("change", aoMudar); raiz.removeEventListener("click", aoClicar); };
}

ligaPlano();})();
</script>
