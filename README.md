# Quiosque do Coração — Delivery de Caldos

Site de delivery cinematográfico, no estilo Apple, para o **@quiosque_do_coracao**,
o quiosque da **Praça do Coração, em Santa Cruz Cabrália (BA)**.
Caldos feitos na hora, cerveja gelada e bom atendimento.
É HTML, CSS e JS puros, sem build. Para rodar, abra o `index.html` ou sirva a pasta:

```bash
python3 -m http.server 8000   # http://localhost:8000
```

![Hero](docs/hero.png)
![Cardápio](docs/cardapio.png)
![Promoção](docs/promocao.png)
![Eventos](docs/eventos.png)
![Produto](docs/produto.png)

## Editar conteúdo

Tudo fica em **`assets/data.js`**: loja, WhatsApp, horários, frete, tamanhos, acompanhamentos, cardápio e agenda de eventos.
No arquivo, ✅ marca o que veio do perfil do Instagram e ✏️ marca o que é exemplo.

**Veio do perfil:** a logo (recortada da foto de perfil, em `assets/logo-*.png`), a bio, a Praça do Coração em Santa Cruz Cabrália – BA,
o *Caldo de Vaca Atolada* em destaque ("Hoje é dia", R$ 15), a promoção Heineken (de R$ 60 por R$ 45),
a cerveja "só geladíssima" (Heineken, Corona), o horário "a partir das 17h" e os eventos (Os Timbaleiros, Ariane Reis, pôr do sol).

> ⚠️ **Antes de publicar, confirme:** o número do WhatsApp (`5500000000000`), os outros caldos e preços, os tamanhos, os acompanhamentos, o frete e as formas de pagamento.

Os caldos são desenhados em SVG a partir das cores `broth` e `garnish`, e as cervejas a partir de `glass`, `liquid` e `label`.
Um item com `pack` aparece como balde com 3 garrafas.
Os eventos ganham o selo "Em breve", "É hoje!" ou "Já rolou" automaticamente, conforme a data.

## Experiência

- **Hero cinematográfico**: pôr do sol no mar da praça, com a tigela de Vaca Atolada soltando vapor sobre o horizonte. Ao rolar, a tigela sobe e cresce.
- **Manifesto**: o texto acende palavra por palavra com o scroll.
- **Destaque fixo**: a tela fica presa enquanto 3 capítulos passam ("Hoje é dia de Vaca Atolada", "Feito na hora", "Chega fumegando") e a tigela gira.
- **Promoção** Heineken com balde de gelo ilustrado, e **Eventos** com a agenda da praça.
- **Cardápio** com filtros em pílula e cards com hover em mola.
- **Ficha do produto** com controle segmentado de tamanho, acompanhamentos, observação e quantidade. No celular, abre como bottom sheet.
- **Sacola** guardada no `localStorage`, com cálculo de frete grátis. O cliente escolhe **entrega ou retirada no quiosque**, e o checkout **envia o pedido formatado pelo WhatsApp**.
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

**Tipografia**: SF Pro (sistema Apple), com Inter como fallback, para toda a interface.
Kaushan Script (`--font-script`) aparece só em toques de marca, ecoando o letreiro manuscrito da logo: o nome na nav, "Todo dia" e "feito com coração".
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
