# MASTER — Design System do portfólio davidev.java

Fonte única de verdade. Todo token do `estilo.css` sai daqui. Nenhum valor
novo entra no CSS sem entrar antes nesta página.

**Origem:** as cores foram medidas por amostragem nas fotos do Porsche 911 GT3
Shark Blue, não escolhidas de memória. O preto veio do teto e do asfalto
(`#0D0D0D`, neutro), o azul da lataria sob luz, o dourado da roda.

---

## Teses

**Visual** — Preto e branco-frio cortados em faixas cheias, com o azul Shark
como único sinal de ação e o dourado reservado aos números; Inter Tight pesada
nos títulos contra JetBrains Mono nas placas; espaçamento regular de base 4 e
apertado; componentes sem sombra, separados por hairline de 1px e raio curto.

**Interação** — Transições curtas e secas, 140 a 200 ms, em ease-out; hover
muda cor e borda, nunca escala nem levanta; um único momento orquestrado na
abertura, e nas outras faixas o bloco só aparece; proibido bounce, elástico,
parallax, glow pulsante e sombra que cresce.

---

## Cor

Cada faixa declara `data-tema` e só os valores trocam. Nenhum componente
escreve cor literal — todos leem as variáveis.

### `data-tema="escuro"`

| Token | Valor | Uso |
|---|---|---|
| `--fundo` | `#0B0B0B` | fundo da faixa |
| `--texto` | `#F2F2F2` | títulos e texto principal |
| `--texto-suave` | `#9A9A9E` | corpo e legendas |
| `--borda` | `#242424` | hairline de 1px |
| `--acento` | `#4D8DF5` | links, placas, título do nó da API |
| `--acento-forte` | `#1355D4` | fundo de botão, etiqueta |
| `--acento-hover` | `#2E6FF2` | botão sob o cursor |
| `--acento-fraco` | `rgba(77,141,245,.10)` | fundo do nó destacado |
| `--dourado` | `#C6AC72` | **só** os números das réguas |
| `--aparelho` | `#161616` | moldura do celular |

### `data-tema="claro"`

| Token | Valor | Uso |
|---|---|---|
| `--fundo` | `#F0F1F3` | fundo da faixa |
| `--texto` | `#0B0B0B` | títulos e texto principal |
| `--texto-suave` | `#55585E` | corpo e legendas |
| `--borda` | `#D9DBDF` | hairline de 1px |
| `--acento` | `#1146B8` | links e placas |
| `--acento-forte` | `#0E3A9C` | fundo de botão |
| `--dourado` | `#8A6E33` | números — escurecido, senão vira mostarda ilegível |

### `data-tema="aprovaia"`

A faixa do AprovaIA veste a paleta do próprio produto, tirada do `CLAUDE.md`
dele: `--acento` `#1D4ED8`, fundo `#EEF2F9`, texto `#0A1424`. Mesmo desenho,
pele do cliente.

### Contraste medido

| Par | Razão | Passa |
|---|---|---|
| `#F2F2F2` sobre `#0B0B0B` | 18,1:1 | AAA |
| `#9A9A9E` sobre `#0B0B0B` | 7,6:1 | AAA |
| `#4D8DF5` sobre `#0B0B0B` | 5,9:1 | AA |
| `#C6AC72` sobre `#0B0B0B` | 8,7:1 | AAA |
| branco sobre `#1355D4` | 7,3:1 | AAA |
| `#55585E` sobre `#F0F1F3` | 6,7:1 | AA |
| `#1146B8` sobre `#F0F1F3` | 7,9:1 | AAA |

---

## Tipografia

| Papel | Família | Peso | Onde |
|---|---|---|---|
| Display | Inter Tight | 900 | `h1`, números das réguas |
| Título | Inter Tight | 800 | `h2`, `h3`, rótulo de contato |
| Corpo | Inter | 400 | parágrafos, listas |
| Dado | JetBrains Mono | 400/700 | placas, fichas, legendas, botões |

O mono nas placas uppercase não é default meu — está no design system
DAVIDEV.JAVA desde antes: *"JetBrains Mono (placas, números de OS, timestamps,
labels uppercase)"*.

### Escala

| Elemento | Tamanho |
|---|---|
| `h1` | `clamp(46px, 7vw, 84px)` · line-height 1.02 · tracking −.035em |
| `h2` | `clamp(28px, 4vw, 46px)` · line-height 1.02 · tracking −.032em |
| Número da régua | `clamp(42px, 5.4vw, 68px)` · 900 · line-height .92 · tabular |
| Corpo | 17px · line-height 1.68 · máx 56ch |
| Decisão | 15.5px · line-height 1.6 · máx 62ch |
| Placa | 11px · tracking .16em · uppercase |
| Ficha / legenda | 12px |

Linha de leitura sempre abaixo de 80 caracteres: corpo em 56ch, decisões em 62ch.

---

## Espaçamento

Base 4. Tudo é múltiplo, e nada usa o `gap` do grid para separar texto — o
ritmo vertical é margem de cada elemento, senão o gap domina e as margens
viram decoração morta.

| Papel | Valor |
|---|---|
| Faixa (vertical) | `clamp(58px, 6.4vw, 94px)` |
| Faixa (lateral) | `clamp(24px, 7vw, 110px)` |
| Placa → título | 14px |
| Título → corpo | 18px |
| Corpo → corpo | 14px |
| Corpo → botões | `clamp(22px, 2.6vw, 30px)` |
| Entre colunas | `clamp(30px, 3.6vw, 54px)` |
| Largura máxima | 1140px |

---

## Forma

| Elemento | Raio | Por quê |
|---|---|---|
| Blocos, botões, nós | 6px | canto curto; pílula é macia demais para a tese |
| Fichas de tecnologia | 4px | menor que o bloco que as contém |
| Foto | 8px | |
| Logo | 24% | proporcional, acompanha o tamanho |
| Moldura do celular | 46px | é o formato físico do aparelho, não uma escolha |
| Ilha do celular | pílula | idem |

**Sombra: nenhuma.** A separação vem de borda de 1px. A única exceção é a
borda interna da moldura do celular, `inset 0 0 0 1px rgba(255,255,255,.09)`,
que dá o brilho da quina do aparelho.

---

## Movimento

| Token | Valor |
|---|---|
| Hover | 140 ms `ease-out` |
| Entrada de bloco | 200 ms `ease-out` (opacidade) |
| Deslocamento da abertura | 180 ms `cubic-bezier(.33, 1, .68, 1)` |
| Cascata | 50 ms por bloco, teto de 200 ms |
| Deslocamento | 12px, **só na abertura** |

Só dois easings no projeto inteiro: `ease-out` e `cubic-bezier(.33,1,.68,1)`.
Só três durações: 140 ms, 180 ms, 200 ms.

### Regras

- Só `opacity`, `transform` e cor são animados. Nunca `width`, `height`, `top`,
  `left`, `margin` ou `padding` — cada um força reflow por quadro.
- A entrada usa `ease-out`. Nunca `ease-in` numa entrada: hesitar ao entrar
  parece travamento.
- O deslocamento vive só na abertura. Repetir a subida em toda seção é o
  enfeite que faz a página parecer template.
- `prefers-reduced-motion` desliga tudo, no CSS e no JS. O JS marca os blocos
  como visíveis na hora em vez de observar.
- Esconder é tarefa do CSS sob a classe `js-anim`, ligada por uma linha no
  `<head>`. Sem JS, nada some.

### Por que IntersectionObserver e não `animation-timeline`

`animation-timeline: view()` é CSS nativo e seria preferível pelo
`motion-principles`, mas o Firefox só passou a suportar na versão 128 e o
Safari antigo não tem. Como o fallback em JS teria que existir de qualquer
forma, o projeto fica só com ele — um observador, sem código duplicado.

---

## Estados

Todo elemento interativo tem os cinco. Focus nunca é removido sem substituto:
`:focus-visible` desenha `outline: 2px solid var(--acento)` com `offset: 3px`.

| Elemento | default | hover | focus | active | disabled |
|---|---|---|---|---|---|
| Botão sólido | `--acento-forte` | `--acento-hover` | outline | — | n/a |
| Botão contorno | borda `--borda` | borda + texto `--acento` | outline | — | n/a |
| Link do topo | `--texto-suave` | `--acento` | outline | — | n/a |
| Contato | `--texto` | `--acento` (rótulo e valor) | outline | — | n/a |

---

## Auditoria — resultado

Rodada com a checklist do `design-audit` em 16/09/2026.

**Critical — zero achados.**

| Verificação | Resultado |
|---|---|
| `prefers-reduced-motion` | presente no CSS e no JS |
| `outline: none` sem substituto | nenhum |
| Animando propriedade de layout | nenhuma |
| `div`/`span` clicável sem role | nenhum |

**Important — um achado, corrigido.**

| Verificação | Resultado |
|---|---|
| `:hover` sem transição | `.valor-contato` mudava de cor sem transição — **corrigido**, 140 ms |
| `transition: all` | nenhum |
| `setTimeout` em animação | nenhum |
| `will-change` | nenhum |
| SVG decorativo sem `aria-hidden` | nenhum — 6 ícones e 2 setas, todos marcados |
| Imagem decorativa sem `alt=""` | nenhuma — 3 marcadas |

**Consistência**

- 3 durações no projeto: 140 ms, 180 ms, 200 ms. O skill pede no máximo 5.
- 2 easings: `ease-out` e `cubic-bezier(.33,1,.68,1)`. O skill pede no máximo 5.
- Hex fora de token: só dentro dos blocos pretos da stack e da moldura do
  celular, onde a cor é fixa por decisão — o bloco é sempre preto, o aparelho
  é sempre escuro, independente do tema da faixa.

**Backlog**

- Responsivo verificado em 1040px e 860px. Falta conferir em 375px e 1440px
  num navegador de verdade.
- O print do sistema de oficina dentro do celular ainda é roxo, da identidade
  anterior. Sai quando o sistema for redesenhado.
