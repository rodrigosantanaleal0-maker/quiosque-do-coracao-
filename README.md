# Quiosque do Coração — Delivery de Caldos

Site de delivery cinematográfico, no estilo Apple, para o **@quiosque_do_coracao**.
É HTML, CSS e JS puros, sem build. Para rodar, abra o `index.html` ou sirva a pasta:

```bash
python3 -m http.server 8000   # http://localhost:8000
```

![Hero](docs/hero.png)
![Cardápio](docs/cardapio.png)
![Produto](docs/produto.png)

## Editar conteúdo

Tudo fica em **`assets/data.js`**: nome, WhatsApp, horários, taxa de entrega, tamanhos, acompanhamentos, categorias e caldos.
Cada caldo tem `broth` (2 cores do caldo) e `garnish` (2 cores dos ingredientes). Com essas cores o site desenha a tigela em SVG automaticamente.

> ⚠️ O conteúdo atual é um **modelo** (cardápio típico de caldos, preços de exemplo e WhatsApp `5500000000000`).
> Troque pelos dados reais do perfil antes de publicar.

## Experiência

- **Hero cinematográfico**: fundo preto, brilho de brasa, vapor animado. Ao rolar, a tigela sobe e cresce.
- **Manifesto**: o texto acende palavra por palavra com o scroll.
- **Destaque fixo**: a tela fica presa enquanto 3 capítulos passam ("O caldo da casa", "6 horas de cozimento", "Chega fumegando") e a tigela gira.
- **Cardápio** com filtros em pílula e cards com hover em mola.
- **Ficha do produto** com controle segmentado de tamanho, acompanhamentos, observação e quantidade. No celular, abre como bottom sheet.
- **Sacola** guardada no `localStorage`, com cálculo de frete grátis. O checkout **envia o pedido formatado pelo WhatsApp**.
- Nav de vidro (blur) que troca para o tema claro sobre seções claras.
- Acessível: foco visível, Esc fecha os modais, aria nos controles, e `prefers-reduced-motion` desliga as animações.

## Design system

Os tokens ficam no topo de `assets/styles.css` (`:root`).

| Token | Valor | Uso |
|---|---|---|
| `--c-black` | `#000` | Fundo cinematográfico |
| `--c-ink` | `#1d1d1f` | Texto em fundo claro |
| `--c-ink-2` | `#6e6e73` | Texto secundário |
| `--c-mist` | `#f5f5f7` | Seções claras |
| `--c-graphite` | `#161617` | Tiles escuros |
| `--c-heart` | `#ff3b30` | Acento principal (CTA, coração) |
| `--c-ember` | `#ff9f0a` | Acento quente (eyebrows, destaques) |
| `--grad-warm` | âmbar → vermelho → rosa | Títulos em gradiente |

**Tipografia**: SF Pro (sistema Apple), com Inter como fallback.
Títulos em peso 700, com tracking negativo (`-0.035em`) e tamanho fluido via `clamp()` (hero até 120px).
Corpo de 17px (padrão iOS) e eyebrows em 15px/600 na cor de acento.

**Forma**: raios de 12, 18 e 28 px, e pílula (980px) para botões e chips.
**Espaço**: escala de 4 (4 → 140px).
**Movimento**: curva Apple `cubic-bezier(.28,.11,.32,1)`, mola `cubic-bezier(.34,1.56,.64,1)` e durações de 200, 450 e 900 ms.

## Estrutura

```
index.html          # marcação das seções
assets/data.js      # dados da loja (edite aqui)
assets/styles.css   # design system + estilos
assets/app.js       # tigelas SVG, scroll, cardápio, sacola, WhatsApp
```
