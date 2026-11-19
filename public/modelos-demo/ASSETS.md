# Registro de procedência · templates (só heros)

A página /modelos mostra apenas a abertura (hero) de cada template. Marcas, pessoas, filmes, produtos e preços são **fictícios**; todo o texto está em português. Atualizado em 15/11/2026.

| Template | Pasta | Origem | Imagens | Alterações |
|---|---|---|---|---|
| Caixa Quente Smash | `caixa-quente/` | Pacote "caixa-quente-hero-para-claude.zip" do Henrique (só a hero) | Céu, hambúrguer na mão, entregador e referência do próprio pacote (`assets/`), gerados por imagem conforme `referencias/ASSETS.md` do pacote | Nenhuma: arquivos de `dist/` copiados como vieram. Fontes Anton, Teko e Inter (SIL OFL), licenças em `caixa-quente/licencas-fontes/` |
| Acervo Leon Vasari | `acervo-vhs/` | Prompt "Curved VHS Archive" do Henrique | 4 folhas geradas no Higgsfield na conta do Henrique, baixadas dos links do prompt | Nenhuma nas imagens; os cartazes trazem títulos em inglês, por isso o site mostra o título em português e o original. Fontes Inter Tight, Newsreader e Noto Sans JP (SIL OFL) pelo Google Fonts |
| Casa Vell | `casa-vell/` | Pacote "maison-vell-para-claude.zip" do Henrique (marca original "Maison Vell") | 2 sprites WebP embutidos, do próprio pacote; as modelos são pessoas geradas por imagem, não pessoas reais | Textos traduzidos, marca rebatizada, preços em R$, coluna lateral mostra só as 2 peças do look. Fontes Inter e Michroma embutidas, licenças em `casa-vell/licencas-fontes/` |

| Terral Agropecuária | `terral-agro/` | Construído pela Syntropic (repositório `syntropic-templates`, nicho `agro`) | Vídeo aéreo de lavoura (Pexels 33034070) recodificado e com correção leve de cor; fotos do Pexels; mapa da malha municipal do IBGE | Empresa, endereço, telefone e dias de entrega fictícios. Fonte Geist (SIL OFL) embutida. Aviso de demonstração e noindex |
| Vértice Odontologia | `vertice-odonto/` | Construído pela Syntropic (nicho `odonto`), estrutura de referência amlsaude.com | Fotos do Pexels; foto do dentista retocada (nome bordado removido); "antes" dos casos retocados e marcados como simulação; mapa do IBGE | Clínica, equipe, números e avaliações fictícios. Fonte Geist (SIL OFL). Aviso de demonstração e noindex |
| Arantes Leme Advocacia | `arantes-leme/` | Construído pela Syntropic (nicho `advocacia`) | Fotos do Pexels (Têmis, retratos e áreas); mapa do IBGE | Escritório, equipe e inscrições na OAB fictícios; publicidade conforme o Provimento 205/2021 do CFOAB; dúvidas com base legal. Fontes Schibsted Grotesk e IBM Plex Sans (SIL OFL). Aviso de demonstração e noindex |
| Fruvi | `fruvi/` | Prompt "Blendy flavour slider hero" do Henrique, refeito pela Syntropic (Vite + React + GSAP) | 4 folhas de produto do próprio prompt; os textos originais dos rótulos foram apagados e o rótulo foi redesenhado em português por script (sem IA). Capa de compartilhamento montada com as mesmas folhas | Marca rebatizada (Blendy → Fruvi), sabores e todo o texto em português, contato dirigido à Syntropic com a mensagem marcada como demonstração. Fontes Bricolage Grotesque, Baloo 2 e Dancing Script (SIL OFL) embutidas. Aviso de demonstração e noindex. Gerado com `npm run build:demo` no projeto do Fruvi |
| Ateliê Vira Folha | `vira-folha/` | Briefing "Foldwild Studio" enviado pelo Henrique (12/11/2026) | Cinco sprites de objetos, duas folhas de cenas e seis vídeos dos URLs originais Higgs/CloudFront; sem baixar, recortar ou re-hospedar as mídias | Marca, coleções e conteúdo em português. Fonte Figtree pelo Google Fonts e GSAP 3.12.5 pelo cdnjs. Identificação de ateliê fictício, contato dirigido à Syntropic e noindex. Exceção CSP limitada ao HTML deste modelo. |

Cards da /modelos: `node scripts/derivar-modelos.mjs` (primeira dobra real a 1440 px, sem tratamento de cor).

Vira Folha: capas capturadas da implementação a 1440×900 e 390×844, sem tratamento de cor. As mídias continuam externas, conforme o briefing.

Terral, Vértice e Arantes Leme: gerados com `npm run build:site` no repositório `syntropic-templates` (cada um com o caminho base da sua pasta). Capas capturadas da implementação a 1440×900 (1920×1200) e 390 px (780×975), sem tratamento de cor.

Fruvi: vitrine da /modelos com `fruvi-capa-1280.jpg` (captura a 1440×900, reduzida para 1280×800) e `fruvi-celular-tela-480.jpg` (captura a 390×844, reduzida para 480×1039), sem tratamento de cor.
