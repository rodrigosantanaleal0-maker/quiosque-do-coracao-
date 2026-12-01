# Quiosque do Coração — Delivery de Caldos

Site de **delivery de caldos**, cinematográfico e no estilo Apple, para o **@quiosque_do_coracao**,
o quiosque da **Praça do Coração, em Santa Cruz Cabrália (BA)**.
O delivery leva só caldos. A cerveja gelada, a música e o pôr do sol ficam como convite para ir até a praça.
É HTML, CSS e JS puros, sem build. Para rodar, abra o `index.html` ou sirva a pasta:

```bash
python3 -m http.server 8000   # http://localhost:8000
```

![Hero](docs/hero.png)
![Cardápio](docs/cardapio.png)
![Destaque](docs/destaque.png)
![Eventos](docs/eventos.png)
![Produto](docs/produto.png)

## Editar conteúdo

Tudo fica em **`assets/data.js`**: loja, WhatsApp, horários, frete, tamanhos, acompanhamentos, cardápio e agenda de eventos.
No arquivo, ✅ marca o que veio do perfil do Instagram e ✏️ marca o que é exemplo.

**Veio do perfil:** a logo (recortada da foto de perfil, em `assets/logo-*.png`), a bio, a Praça do Coração em Santa Cruz Cabrália – BA,
o *Caldo de Vaca Atolada* em destaque ("Hoje é dia", R$ 15), o horário "a partir das 17h" e os eventos (Os Timbaleiros, Ariane Reis, pôr do sol).

> ⚠️ **Antes de publicar, confirme:** o número do WhatsApp (`5500000000000`), os outros caldos e preços, os tamanhos, os acompanhamentos, o frete e as formas de pagamento.

### Fotos

As fotos em `assets/img/` são **ilustrativas** e vêm do [Wikimedia Commons](https://commons.wikimedia.org), com licenças livres (CC0, CC BY e CC BY-SA).
Os créditos (autor, licença e link) ficam em `window.PHOTO_CREDITS`, no final de `assets/data.js`, e aparecem no site pelo link **"Créditos das fotos"**, no rodapé.
Esse crédito é exigido pelas licenças CC BY e CC BY-SA, então não o remova enquanto usar essas fotos.

Para usar fotos próprias do quiosque, que é o ideal:
1. Salve a foto em `assets/img/`, em proporção 4:3, com cerca de 1000px de largura.
2. Aponte o campo `photo` do caldo (ou `heroPhoto`, `featurePhoto` e `placePhoto` em `STORE`) para o arquivo.
3. Remova o crédito correspondente de `PHOTO_CREDITS`.

Se alguma foto não carregar, o site desenha uma tigela no lugar, usando as cores `broth` e `garnish`.
Os eventos ganham o selo "Em breve", "É hoje!" ou "Já rolou" automaticamente, conforme a data.

## Experiência

- **Hero cinematográfico**: foto em tela cheia de um caldo sendo servido, com vapor animado. Ao rolar, a foto se aproxima e o texto some suavemente.
- **Manifesto**: o texto acende palavra por palavra com o scroll.
- **Destaque fixo**: a tela fica presa enquanto 3 capítulos passam ("Hoje é dia de Vaca Atolada", "Feito na hora", "Chega fumegando") e a foto circular do caldo gira levemente.
- **Cardápio** com 6 caldos, cada um com foto, e filtros (Carnes, Clássicos, Frutos do mar).
- **Eventos** com a agenda da praça.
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
assets/app.js       # scroll, cardápio, sacola, WhatsApp, créditos
assets/img/         # fotos (Wikimedia Commons, ver créditos)
```
