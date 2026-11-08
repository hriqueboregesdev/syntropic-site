# Registro de procedência · templates (só heros)

A página /modelos mostra apenas a abertura (hero) de cada template. Marcas, pessoas, filmes, produtos e preços são **fictícios**; todo o texto está em português. Atualizado em 08/11/2026.

| Template | Pasta | Origem | Imagens | Alterações |
|---|---|---|---|---|
| Caixa Quente Smash | `caixa-quente/` | Pacote "caixa-quente-hero-para-claude.zip" do Henrique (só a hero) | Céu, hambúrguer na mão, entregador e referência do próprio pacote (`assets/`), gerados por imagem conforme `referencias/ASSETS.md` do pacote | Nenhuma: arquivos de `dist/` copiados como vieram. Fontes Anton, Teko e Inter (SIL OFL), licenças em `caixa-quente/licencas-fontes/` |
| Acervo Leon Vasari | `acervo-vhs/` | Prompt "Curved VHS Archive" do Henrique | 4 folhas geradas no Higgsfield na conta do Henrique, baixadas dos links do prompt | Nenhuma nas imagens; os cartazes trazem títulos em inglês, por isso o site mostra o título em português e o original. Fontes Inter Tight, Newsreader e Noto Sans JP (SIL OFL) pelo Google Fonts |
| Casa Vell | `casa-vell/` | Pacote "maison-vell-para-claude.zip" do Henrique (marca original "Maison Vell") | 2 sprites WebP embutidos, do próprio pacote; as modelos são pessoas geradas por imagem, não pessoas reais | Textos traduzidos, marca rebatizada, preços em R$, coluna lateral mostra só as 2 peças do look. Fontes Inter e Michroma embutidas, licenças em `casa-vell/licencas-fontes/` |

Cards da /modelos: `node scripts/derivar-modelos.mjs` (primeira dobra real a 1440 px, sem tratamento de cor).
