# Registro de procedência · templates

Templates construídos ou adaptados pela Syntropic Studio em 08/11/2026 a partir de prompts e pacotes do Henrique. Marcas, pessoas, filmes, produtos, números e preços são **fictícios**. Todo o texto está em português.

| Template | Pasta | Origem | Imagens | Alterações |
|---|---|---|---|---|
| Acervo Leon Vasari | `acervo-vhs/` | Prompt "Curved VHS Archive" do Henrique | 4 folhas (`img/capas.webp`, `lombadas.webp`, `fix.webp`, `fix2.webp`) geradas no Higgsfield (GPT Image) na conta do Henrique, baixadas dos links do próprio prompt em 08/11/2026 | Nenhuma nas imagens; os cartazes trazem os títulos em inglês e "A Leon Vasari Film" impressos, por isso o site mostra o título em português e o original do cartaz. Fontes Inter Tight, Newsreader e Noto Sans JP (SIL OFL) pelo Google Fonts |
| Lume Telhados Solares | `solar/` | Prompt "Lumen Roof" do Henrique (empresa rebatizada) | 6 imagens (`img/ceu-*`, `foto-*`, `casa-*`) geradas no Higgsfield na conta do Henrique, baixadas dos links do prompt em 08/11/2026 | Nenhuma nas imagens. Valores em R$, garantia com ressalva da taxa mínima da distribuidora. Fonte Instrument Sans (SIL OFL) pelo Google Fonts. A cotação não envia dados |
| Casa Vell | `casa-vell/` | Pacote "maison-vell-para-claude.zip" do Henrique (marca original "Maison Vell") | 2 sprites WebP embutidos no HTML, do próprio pacote; as modelos são pessoas geradas por imagem, não pessoas reais | Textos traduzidos, marca rebatizada para Casa Vell, preços em R$. Fontes Inter e Michroma embutidas, licenças em `casa-vell/licencas-fontes/` |

Capturas para a página /modelos: `scripts/capturar-modelo.mjs` e `scripts/derivar-modelos.mjs`. O card da Casa Vell é recortado abaixo dos rostos.
