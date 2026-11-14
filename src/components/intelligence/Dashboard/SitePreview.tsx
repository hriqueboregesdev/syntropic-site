import { Clock, MapPin, MessageCircle, Search } from "lucide-react";
import type { CSSProperties } from "react";
import { rise } from "../animations/motion";

/**
 * Prévia de um site completo de negócio local, como os que a Syntropic Studio entrega:
 * páginas, botão de WhatsApp e presença no Google. Negócio fictício ("Ateliê Aurora"), só para demonstração.
 */
export type SiteReveal = { chrome?: number; nav?: number; hero?: number; cta?: number; cards?: number; google?: number };

const SERVICES = [
  { title: "Bolos sob encomenda", text: "Escolha sabor, tamanho e data de entrega." },
  { title: "Doces para festas", text: "Kits prontos para aniversários e eventos." },
  { title: "Cafés da manhã", text: "Cestas montadas e entregues no horário." },
];

export function SitePreview({ reveal, style }: { reveal?: SiteReveal; style?: CSSProperties }) {
  const has = reveal !== undefined;
  const v = (k: keyof SiteReveal) => (has ? reveal?.[k] ?? 0 : undefined);
  return (
    <div className="si-site" style={style} aria-label="Prévia de site completo">
      <div className="si-site-chrome" style={{ opacity: v("chrome") }}>
        <span className="si-site-dots"><i /><i /><i /></span>
        <span className="si-site-url"><Search size="0.9em" strokeWidth={2} />atelieaurora.com.br</span>
      </div>
      <div className="si-site-nav" style={rise(v("nav"), 0.4)}>
        <b>Ateliê Aurora</b>
        <span>Início</span><span>Serviços</span><span>Sobre</span><span>Perguntas</span><span>Contato</span>
      </div>
      <div className="si-site-hero">
        <div style={rise(v("hero"), 0.8)}>
          <div className="si-site-kicker">Confeitaria em Passos, MG</div>
          <div className="si-site-title">Doces feitos à mão, do pedido à sua mesa.</div>
        </div>
        <div className="si-site-ctas" style={rise(v("cta"), 0.6)}>
          <span className="si-site-btn si-site-btn-wa"><MessageCircle size="1.05em" strokeWidth={2.2} />Pedir pelo WhatsApp</span>
          <span className="si-site-btn si-site-btn-ghost">Ver serviços</span>
        </div>
      </div>
      <div className="si-site-cards">
        {SERVICES.map((c, i) => (
          <div key={c.title} className="si-site-card" style={rise(has ? Math.min(1, Math.max(0, (v("cards") ?? 0) * 3 - i)) : undefined, 0.6)}>
            <b>{c.title}</b>
            <span>{c.text}</span>
          </div>
        ))}
      </div>
      <div className="si-site-google" style={rise(v("google"), 0.6)}>
        <span className="si-site-g">G</span>
        <span><b>Ateliê Aurora</b> · Perfil da Empresa no Google</span>
        <span className="si-site-meta"><Clock size="1em" strokeWidth={2} />Aberto hoje · 8h às 18h</span>
        <span className="si-site-meta"><MapPin size="1em" strokeWidth={2} />Passos, MG</span>
      </div>
    </div>
  );
}
