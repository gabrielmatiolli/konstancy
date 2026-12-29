# Design system do Konstancy

O nome da linguagem é **Foto primeiro**. A referência é o Airbnb: fundo branco, foto grande,
cantos generosos, ação em pílula, sombra só no que flutua e a cor da marca usada com economia.

Três coisas são só nossas e aparecem em todo lugar:

- **O verde.** Uma ação verde por assunto; o resto é preto, cinza e foto.
- **A fita.** Dias seguidos viram uma barra contínua. Faltou, a fita corta.
- **Os pictogramas.** Dez atividades desenhadas no mesmo traço dos ícones do app.

O símbolo junta as três: um K montado com dias, em que a haste é a fita e o último ponto é hoje.

Os valores moram em `src/app/globals.css`; os componentes, em `src/componentes/`.

## Regras que decidem quase tudo

1. **A foto manda.** Se a tela tem foto, ela é o maior elemento e nada compete com ela.
2. **Um botão verde por assunto.** É a ação que aquele pedaço da tela existe para provocar; as
   outras são `btn-suave` ou `link`. O "+" da barra de baixo é fixo e não entra na conta.
3. **Sombra é para o que flutua** (botão sobre a foto, pílula do check-in, folha de
   confirmação). Cartão parado usa fio de 1px.
4. **Espaço separa, linha organiza.** Entre assuntos, espaço; entre itens iguais, fio.
5. **Só a primeira letra maiúscula.** Sem texto todo em maiúsculas nem rótulo acima do título.
6. **Celular de 360px primeiro.** Tablet a partir de 768px (`md`), computador a partir de
   1024px (`lg`).

## Cor

| Token (classe) | Claro | Escuro | Para quê |
| --- | --- | --- | --- |
| `fundo` | `#ffffff` | `#101312` | a página |
| `superficie` | `#ffffff` | `#191d1b` | cartão, folha, campo |
| `superficie-2` | `#f4f6f5` | `#222725` | botão suave, área neutra |
| `superficie-3` | `#e8ebe9` | `#2d3330` | o mesmo, com o mouse em cima |
| `texto` | `#1b201d` | `#f1f4f2` | texto e ícones |
| `suave` | `#626966` | `#a6afaa` | texto de apoio |
| `borda` | `#e1e5e3` | `#2c322f` | fios e divisórias |
| `borda-forte` | `#858d89` | `#77807b` | contorno de campo |
| `marca`, `marca-2` | `#08874b`, `#05703f` | `#35c985`, `#1fb573` | fundo do botão principal (degradê) |
| `marca-texto` | `#ffffff` | `#04150d` | texto sobre `marca` |
| `marca-viva` | `#0fa35d` | `#2fcf88` | gráficos: fita, anéis, símbolo |
| `marca-forte` | `#006a3a` | `#6fe3ae` | texto verde |
| `marca-suave` | `#e4f6ec` | `#143324` | fundo tingido |
| `perigo`, `perigo-suave` | `#c2261f`, `#fdeeec` | `#ff9187`, `#3a1c1a` | apagar, erro |
| `perigo-texto` | `#ffffff` | `#2a0806` | texto sobre `perigo` |

O tema segue o do aparelho. A landing é sempre clara (classe `sempre-clara` no elemento de fora).

Sobre uma foto a cor não muda com o tema: etiqueta branca com texto `tinta` (`#1b201d`), coração
em `curtida` (`#e5364d`) e degradê preto atrás de texto branco.

**Contraste medido** (mínimos da WCAG AA: 4,5 para texto, 3 para ícone e contorno):

| Par | Claro | Escuro |
| --- | --- | --- |
| `texto` / `fundo` | 16,5 | 16,9 |
| `suave` / `fundo` | 5,6 | 8,3 |
| `suave` / `superficie-3` (pior caso) | 4,7 | 5,7 |
| `marca-texto` / `marca` | 4,6 | 8,8 |
| `marca-forte` / `marca-suave` | 6,0 | 8,7 |
| `perigo` / `perigo-suave` | 5,2 | 7,1 |
| `marca-viva` / `fundo` (gráfico) | 3,3 | 9,3 |
| `borda-forte` / `fundo` (contorno) | 3,4 | 4,6 |

`marca-viva` não serve para texto no tema claro: use `marca-forte`.

## Letra

Figtree variável, servida pelo próprio app (~20 KB). Números que se comparam levam `tabular-nums`.

| Uso | Tamanho | Classe |
| --- | --- | --- |
| Título de tela | 28 → 32px, 700 | `titulo-pagina` |
| Título de seção | 20 → 22px, 600 | `subtitulo` |
| Rótulo de grupo | 18px, 600 | `rotulo` |
| Texto | 16px | padrão |
| Apoio | 14 ou 15px, `text-suave` | `text-sm`, `text-[15px]` |
| Etiqueta e legenda | 13px | `text-[13px]` |

Os campos têm sempre 16px: menos que isso, o iPhone dá zoom na tela ao tocar.

## Forma, sombra e movimento

- **Cantos:** campo 12px (`rounded-campo`), miniatura 14px (`rounded-miniatura`), cartão 20px
  (`rounded-cartao`), foto grande 24px (`rounded-3xl`), folha 32px (`rounded-folha`). Botão e
  etiqueta são pílulas.
- **Sombra:** `shadow-1` botão sobre a foto, `shadow-2` cartão que flutua, `shadow-3` pílula do
  check-in e folha.
- **Toque:** no celular, todo alvo tem pelo menos 44px. Se o desenho é menor, a área cresce com
  `after:absolute after:-inset-*`, como em `BotaoCurtir`.
- **Movimento:** 150 a 360 ms com `ease-suave`, só em `transform` e `opacity`. Quem pede menos
  movimento no aparelho não vê animação.
- **Entre telas:** a foto tocada no feed ou no painel cresce até virar a foto do check-in
  (`FotoCheckin`). O nome da transição só pode existir uma vez por tela; onde a mesma foto se
  repete, use `ImagemDoCheckin`.

## Classes prontas

| Classe | O que é |
| --- | --- |
| `btn-primario`, `btn-suave`, `btn-perigo` | botões em pílula, 48px de altura |
| `btn-icone`, `btn-flutuante` | botão redondo; o flutuante vai sobre a foto |
| `link` | ação discreta, sublinhada |
| `pilula` | etiqueta branca sobre a foto |
| `chip` | opção de escolha (rádio dentro do `label`) |
| `campo`, `grupo-de-campos` | campo com rótulo dentro; vários colados num bloco |
| `dica`, `erro` | texto de ajuda e aviso de erro |
| `cartao` | superfície com fio e canto de 20px |
| `coluna` | largura de formulário e lista (576px) |
| `detalhe`, `detalhe-foto`, `detalhe-folha` | tela com foto: folha que sobe no celular, lado a lado no computador |
| `trilho` | fila que rola de lado e encaixa |
| `leve` | não desenha nem baixa fotos do que está longe da tela |
| `esqueleto` | bloco de carregamento |
| `surgir`, `pulsar`, `desenrolar`, `subir-ao-rolar`, `folha-modal` | movimentos: entrada, curtida, fita e barra da landing, folha de confirmação |

## Componentes

| Componente | Quando usar |
| --- | --- |
| `NavInferior`, `NavTopo` | navegação: embaixo no celular, no alto a partir de 768px |
| `Topo`, `BotaoVoltar` | cabeçalho de tela: título, apoio, voltar e uma ação; voltar sobre a foto |
| `Campo`, `CampoTexto`, `CampoSenha`, `CampoCodigo` | todo campo de texto |
| `Formulario` | form ligado a uma Server Action: erro, sucesso e estado de envio |
| `BotaoConfirmar` | tudo que apaga ou remove; abre a folha de confirmação |
| `Interruptor`, `SeletorDePlano` | liga/desliga; escolha de plano |
| `PilulaDeCheckin` | a ação do dia, no alto do início |
| `Carrossel` | fila de fotos com título e, no computador, setas |
| `CartaoCheckin`, `MiniCheckin` | treino de hoje; treino dos outros dias |
| `SurpresaDoDia` | mosaico borrado até a pessoa postar |
| `ColagemDoDesafio` | uma foto grande e duas menores |
| `Fita`, `GradeDias`, `CalendarioDeTreinos` | dias treinados (ver abaixo) |
| `Avatar`, `PilhaDeAvatares` | uma pessoa; várias |
| `IconeAtividade` | pictograma da atividade |
| `Louro` | número ou nome de quem venceu |
| `Vazio` | nada para mostrar ainda: diz o que é e dá o próximo passo |
| `NadaAqui` | página que não existe ou foi apagada |
| `Marca`, `Simbolo` | símbolo com o nome; só o símbolo |

Os outros arquivos da pasta servem a uma tela só (`CapturaCheckin`, `FormNovoDesafio`,
`CompartilharConvite` e afins).

## A fita

| Dia | Desenho |
| --- | --- |
| Treinou | verde, emendado com os vizinhos; sozinho, vira bolinha |
| Não treinou | ponto cinza, que quebra a fita |
| Hoje, ainda sem treino | anel tracejado: dá tempo |
| Por vir | ponto claro |

O estado nunca depende só da cor: a forma muda, e cada linha tem o total escrito.

## Texto

- Frases curtas, em português do dia a dia, falando com "você".
- O botão diz o que faz: "Publicar check-in", não "Enviar".
- Erro diz o que houve e o que fazer. O que a pessoa digitou fica no campo.
- Confirmação pergunta pelo nome ("Remover Célia Andrade?") e conta a consequência.
- Humor, só onde ninguém está com pressa nem com problema.

## Antes de entregar uma tela

- [ ] Funciona a 360px, a 820px e a 1440px, nos dois temas
- [ ] Um só botão verde por assunto
- [ ] Dá para usar só com o teclado, e o foco aparece
- [ ] Tem versão vazia, carregando e com erro
- [ ] Nome comprido corta com reticências ou quebra (`wrap-anywhere`), sem empurrar o resto
- [ ] Foto fora da tela usa `loading="lazy"`; fileira longa usa `leve`

## Trocar a marca

- **Cor:** mude o bloco "Verde Konstancy" em `globals.css`, no claro e no escuro, e confira os
  pares da tabela de contraste.
- **Símbolo:** `src/componentes/Marca.tsx` e `scripts/gerar-icones.mjs`. Depois,
  `node scripts/gerar-icones.mjs` recria os ícones do app.
- **Imagem de compartilhamento:** `src/app/site/opengraph-image.jpg` (1200×630), com o texto
  alternativo em `opengraph-image.alt.txt`.
