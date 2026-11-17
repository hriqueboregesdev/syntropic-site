"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue, type Variants } from "framer-motion";
import { Icone, Selo, type IconeNome } from "./icones";
import { compromissos, etapas, fechamento, hero, modelos, nav, passos, perguntas, rodape, vitrines, WA_DIAGNOSTICO, WA_SITE, type Ramo } from "./conteudo";
import "./home-v6.css";

const mola = { type: "spring" as const, stiffness: 260, damping: 20 };
const entra: Variants = { oculto: { opacity: 0, y: 28 }, visivel: { opacity: 1, y: 0, transition: mola } };

function Revela({ children, className, atraso = 0 }: { children: React.ReactNode; className?: string; atraso?: number }) {
  const parado = useReducedMotion();
  if (parado) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} variants={entra} initial="oculto" whileInView="visivel" viewport={{ once: true, margin: "-60px" }} transition={{ ...mola, delay: atraso }}>
      {children}
    </motion.div>
  );
}

/* ───────── barra flutuante ───────── */
function Barra() {
  const [aberto, setAberto] = useState(false);
  useEffect(() => {
    const fecha = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fecha);
    return () => window.removeEventListener("keydown", fecha);
  }, []);
  return (
    <header className="v6-barra-wrap">
      <nav className="v6-barra" aria-label="Principal">
        <Link href="/" className="v6-marca" aria-label="Syntropic Studio, início">
          <Selo className="v6-marca-selo" />
          <span className="v6-marca-nome">syntropic</span>
        </Link>
        <ul className="v6-barra-links">
          {nav.map((n) => (
            <li key={n.href}><a href={n.href}>{n.label}</a></li>
          ))}
        </ul>
        <a className="v6-btn v6-btn-branco v6-barra-cta" href={WA_SITE} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
        <button type="button" className="v6-barra-menu" aria-expanded={aberto} aria-controls="v6-gaveta" onClick={() => setAberto((v) => !v)}>
          <span className="v6-sr">{aberto ? "Fechar menu" : "Abrir menu"}</span>
          <span aria-hidden="true" className={`v6-hamb ${aberto ? "x" : ""}`}><i /><i /></span>
        </button>
      </nav>
      <div id="v6-gaveta" className={`v6-gaveta ${aberto ? "aberta" : ""}`} hidden={!aberto}>
        <ul>
          {nav.map((n) => (
            <li key={n.href}><a href={n.href} onClick={() => setAberto(false)}>{n.label}</a></li>
          ))}
        </ul>
        <a className="v6-btn v6-btn-blurple v6-btn-g" href={WA_SITE} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
      </div>
    </header>
  );
}

/* ───────── palco 2.5D do topo ───────── */
function useCamada(sx: MotionValue<number>, sy: MotionValue<number>, f: number) {
  return { x: useTransform(sx, (v) => v * f), y: useTransform(sy, (v) => v * f) };
}

function Palco() {
  const ref = useRef<HTMLDivElement>(null);
  const parado = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });
  const c1 = useCamada(sx, sy, 10), c2 = useCamada(sx, sy, 22), c3 = useCamada(sx, sy, 34);
  const move = (e: React.PointerEvent) => {
    if (parado || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <div className="v6-palco" ref={ref} onPointerMove={move} onPointerLeave={() => { mx.set(0); my.set(0); }}>
      <div className="v6-palco-luz" aria-hidden="true" />
      <motion.figure className="v6-janela v6-janela-principal" style={c1}>
        <div className="v6-janela-barra" aria-hidden="true"><i /><i /><i /><span>vertice.com.br</span></div>
        <img src="/syntropic/modelos/vertice-odonto-capa.jpg" alt="Página inicial do modelo Vértice Odontologia, uma clínica fictícia, no computador" />
      </motion.figure>
      <motion.figure className="v6-celular" style={c2}>
        <img src="/syntropic/modelos/terral-agro-celular.jpg" alt="Modelo Terral Agropecuária, um negócio fictício, aberto no celular" />
      </motion.figure>
      <motion.div className="v6-cartao v6-cartao-google" style={c3} aria-hidden="true">
        <span className="v6-cartao-rotulo">Perfil da Empresa no Google</span>
        <strong>Vértice Odontologia</strong>
        <span className="v6-cartao-linha"><i className="v6-ponto ok" />Aberto agora · Passos, MG</span>
        <span className="v6-cartao-acoes"><b>Site</b><b>Rota</b><b className="wa">WhatsApp</b></span>
      </motion.div>
      <motion.div className="v6-cartao v6-cartao-chat" style={c2} aria-hidden="true">
        <span className="v6-cartao-rotulo"><i className="v6-ponto ok" />Nova conversa no WhatsApp</span>
        <p>Olá! Achei vocês no Google. Tem horário amanhã?</p>
      </motion.div>
    </div>
  );
}

function Topo() {
  return (
    <section className="v6-topo" aria-labelledby="v6-titulo">
      <div className="v6-in v6-topo-texto">
        <Revela><span className="v6-pilula"><i className="v6-ponto ok pulsa" />{hero.selo} · {hero.assinatura}</span></Revela>
        <Revela atraso={0.05}><h1 id="v6-titulo" className="v6-h1">{hero.titulo}</h1></Revela>
        <Revela atraso={0.1}><p className="v6-apoio">{hero.apoio}</p></Revela>
        <Revela atraso={0.15} className="v6-ctas">
          <a className="v6-btn v6-btn-blurple v6-btn-g" href={WA_SITE} target="_blank" rel="noopener noreferrer"><Icone nome="contato" className="v6-btn-ic" />{hero.cta}</a>
          <a className="v6-btn v6-btn-escuro v6-btn-g" href="#modelos"><Icone nome="modelos" className="v6-btn-ic" />{hero.cta2}</a>
        </Revela>
      </div>
      <div className="v6-in">
        <Revela atraso={0.2}><Palco /></Revela>
        <p className="v6-nota">{hero.nota}</p>
      </div>
    </section>
  );
}

/* ───────── vitrines alternadas ───────── */
function VisualSite() {
  return (
    <div className="v6-vis v6-vis-site">
      <figure className="v6-janela"><div className="v6-janela-barra" aria-hidden="true"><i /><i /><i /><span>arantesleme.adv.br</span></div>
        <img src="/syntropic/modelos/arantes-leme-capa.jpg" alt="Modelo Arantes Leme Advocacia, um escritório fictício, no computador" /></figure>
      <figure className="v6-celular v6-celular-p"><img src="/syntropic/modelos/arantes-leme-celular.jpg" alt="O mesmo modelo no celular" /></figure>
    </div>
  );
}
function VisualGoogle() {
  return (
    <div className="v6-vis v6-vis-google" aria-hidden="true">
      <div className="v6-busca"><Icone nome="servico" className="v6-busca-ic" mao={false} /><span>dentista em Passos</span></div>
      <div className="v6-perfil">
        <div className="v6-perfil-capa"><img src="/syntropic/modelos/vertice-odonto-capa.jpg" alt="" /></div>
        <strong>Vértice Odontologia</strong>
        <span>Clínica odontológica · Passos, MG</span>
        <span className="v6-cartao-linha"><i className="v6-ponto ok" />Aberto agora</span>
        <div className="v6-perfil-acoes"><b>Site</b><b>Rota</b><b>Ligar</b><b className="wa">WhatsApp</b></div>
      </div>
      <p className="v6-vis-nota">Negócio fictício, usado como exemplo.</p>
    </div>
  );
}
function VisualCuidado() {
  const itens = [["Domínio registrado", true], ["Site publicado", true], ["Perfil no Google", true], ["Assistência ativa", false]] as const;
  return (
    <div className="v6-vis v6-vis-cuidado" aria-hidden="true">
      <div className="v6-canal"><span className="v6-canal-nome"># seu-projeto</span>
        {itens.map(([t, ok]) => (
          <div key={t} className="v6-canal-linha"><i className={`v6-ponto ${ok ? "ok" : "esp"}`} /><span>{t}</span><em className={ok ? "ok" : "esp"}>{ok ? "Feito" : "Todo mês"}</em></div>
        ))}
      </div>
    </div>
  );
}
const visuais = { servico: VisualSite, google: VisualGoogle, cuidado: VisualCuidado } as const;

function Vitrines() {
  return (
    <div className="v6-vitrines">
      {vitrines.map((v, i) => {
        const Visual = visuais[v.id as keyof typeof visuais];
        return (
          <section key={v.id} id={v.id} className={`v6-in v6-vitrine ${i % 2 ? "inv" : ""}`} aria-labelledby={`v6-${v.id}`}>
            <Revela className="v6-vitrine-texto">
              <span className="v6-papel"><i style={{ background: "var(--v6-blurple)" }} />{v.tag}</span>
              <h2 id={`v6-${v.id}`} className="v6-h2">{v.titulo}</h2>
              <p className="v6-texto">{v.texto}</p>
              <ul className="v6-papeis" aria-label="O que entra">
                {v.chips.map((c) => (<li key={c} className="v6-papel"><i />{c}</li>))}
              </ul>
            </Revela>
            <Revela className="v6-vitrine-visual" atraso={0.1}><Visual /></Revela>
          </section>
        );
      })}
    </div>
  );
}

/* ───────── bento ───────── */
function Bento({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return <div ref={ref} onPointerMove={move} className={`v6-bento ${className ?? ""}`}>{children}</div>;
}

function PorQue() {
  return (
    <section className="v6-in v6-secao" aria-labelledby="v6-porque">
      <Revela className="v6-centro"><h2 id="v6-porque" className="v6-h2">Por que a Syntropic</h2></Revela>
      <div className="v6-bentos">
        <Bento className="largo">
          <h3 className="v6-h3">No ar em até 7 dias úteis</h3>
          <p className="v6-texto">Contados a partir do envio das fotos e das informações.</p>
          <ol className="v6-trilha">
            {etapas.map((e, i) => (<li key={e} style={{ ["--i" as string]: i }}><span>{e}</span></li>))}
          </ol>
        </Bento>
        <Bento>
          <h3 className="v6-h3">Fala direto com quem faz</h3>
          <p className="v6-texto">Sem intermediários entre quem pede e quem faz.</p>
          <div className="v6-voz" aria-hidden="true">
            <div className="v6-voz-p falando"><span className="v6-av"><Selo className="v6-av-selo" /></span>Syntropic</div>
            <div className="v6-voz-p"><span className="v6-av voce">V</span>Você</div>
          </div>
        </Bento>
        <Bento>
          <h3 className="v6-h3">Valor fechado</h3>
          <p className="v6-texto">Você sabe o que está incluído e quanto custa antes de começar. Sem surpresa.</p>
          <Icone nome="depoimentos" className="v6-bento-ic" />
        </Bento>
        <Bento className="largo">
          <h3 className="v6-h3">O combinado</h3>
          <ul className="v6-papeis grande">
            {compromissos.map((c) => (<li key={c} className="v6-papel"><i />{c}</li>))}
          </ul>
        </Bento>
      </div>
    </section>
  );
}

/* ───────── modelos (vitrine de descoberta) ───────── */
const ramos: ("Todos" | Ramo)[] = ["Todos", "Saúde", "Comércio", "Serviços", "Gastronomia", "Cultura", "Moda"];
function Modelos() {
  const [filtro, setFiltro] = useState<(typeof ramos)[number]>("Todos");
  const lista = modelos.filter((m) => filtro === "Todos" || m.ramo === filtro);
  return (
    <section id="modelos" className="v6-in v6-secao" aria-labelledby="v6-modelos">
      <Revela className="v6-centro">
        <h2 id="v6-modelos" className="v6-h2">Modelos</h2>
        <p className="v6-apoio">Aberturas criadas pelo estúdio para marcas fictícias. No seu projeto, cada detalhe ganha o seu nome, as suas cores e a sua voz.</p>
      </Revela>
      <div className="v6-filtros" role="group" aria-label="Filtrar por ramo">
        {ramos.map((r) => (
          <button key={r} type="button" aria-pressed={filtro === r} onClick={() => setFiltro(r)}>{r}</button>
        ))}
      </div>
      <div className="v6-modelos">
        {lista.map((m) => (
          <a key={m.id} className="v6-modelo" href={m.demo} target="_blank" rel="noopener noreferrer">
            <div className="v6-modelo-capa"><img src={m.capa} alt="" loading="lazy" /></div>
            <div className="v6-modelo-corpo">
              <span className="v6-modelo-icone" aria-hidden="true">{m.nome.charAt(0)}</span>
              <strong>{m.nome}<span className="v6-selo-v" title="Modelo da Syntropic"><Selo className="v6-selo-v-ic" /></span></strong>
              <span>{m.tipo}</span>
              <span className="v6-papeis"><span className="v6-papel"><i />{m.ramo}</span><span className="v6-papel"><i className="cinza" />Marca fictícia</span></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function ComoFunciona() {
  return (
    <section id="como-funciona" className="v6-in v6-secao" aria-labelledby="v6-como">
      <Revela className="v6-centro"><h2 id="v6-como" className="v6-h2">Como funciona</h2><p className="v6-apoio">Três passos, da primeira conversa ao ar.</p></Revela>
      <ol className="v6-passos">
        {passos.map((p, i) => (
          <Revela key={p.titulo} atraso={i * 0.08} className="v6-passo-wrap">
            <li className="v6-passo"><span className="v6-passo-n">{i + 1}</span><h3 className="v6-h3">{p.titulo}</h3><p className="v6-texto">{p.texto}</p></li>
          </Revela>
        ))}
      </ol>
    </section>
  );
}

function Perguntas() {
  return (
    <section id="perguntas" className="v6-in v6-secao v6-estreito" aria-labelledby="v6-perguntas">
      <Revela className="v6-centro"><h2 id="v6-perguntas" className="v6-h2">Perguntas frequentes</h2></Revela>
      <div className="v6-faq">
        {perguntas.map((q) => (
          <details key={q.p}><summary>{q.p}<span aria-hidden="true" className="v6-faq-mais" /></summary><p>{q.r}</p></details>
        ))}
      </div>
    </section>
  );
}

function Fechamento() {
  return (
    <section className="v6-fecho" aria-labelledby="v6-fecho">
      <div className="v6-in v6-centro">
        <Revela><Selo className="v6-fecho-selo" /></Revela>
        <Revela atraso={0.05}><h2 id="v6-fecho" className="v6-h1">{fechamento.titulo}</h2></Revela>
        <Revela atraso={0.1}><p className="v6-apoio">{fechamento.apoio}</p></Revela>
        <Revela atraso={0.15}><a className="v6-btn v6-btn-blurple v6-btn-xg" href={WA_DIAGNOSTICO} target="_blank" rel="noopener noreferrer"><Icone nome="contato" className="v6-btn-ic" />{fechamento.cta}</a></Revela>
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className="v6-rodape">
      <div className="v6-in v6-rodape-grade">
        <div className="v6-rodape-marca">
          <Link href="/" className="v6-marca" aria-label="Syntropic Studio, início"><Selo className="v6-marca-selo" /><span className="v6-marca-nome">syntropic</span></Link>
          <p>Ordem que cresce.</p>
          <ul className="v6-sociais">
            <li><a href={WA_SITE} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href="https://instagram.com/syntropicstudio" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="https://www.tiktok.com/@syntropic.studio" target="_blank" rel="noopener noreferrer">TikTok</a></li>
          </ul>
        </div>
        {rodape.map((c) => (
          <div key={c.titulo}><h3>{c.titulo}</h3><ul>{c.links.map((l) => (<li key={l.label}><a href={l.href}>{l.label}</a></li>))}</ul></div>
        ))}
      </div>
      <div className="v6-gigante" aria-hidden="true">syntropic</div>
    </footer>
  );
}

export function HomeV6() {
  return (
    <div className="v6">
      <a className="v6-pular" href="#v6-conteudo">Pular para o conteúdo</a>
      <Barra />
      <main id="v6-conteudo">
        <Topo />
        <Vitrines />
        <PorQue />
        <Modelos />
        <ComoFunciona />
        <Perguntas />
        <Fechamento />
      </main>
      <Rodape />
    </div>
  );
}

export type { IconeNome };
