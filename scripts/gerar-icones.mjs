// Ícones do PWA a partir do símbolo (o K montado com dias, de componentes/Marca.tsx):
// node scripts/gerar-icones.mjs
import sharp from "sharp";

const CLARO = "#11a862";
const ESCURO = "#04713d";
const HOJE = "#a9f0cb";

/** O símbolo, com `altura` px, no centro de um quadrado de `lado` px. */
function simbolo(lado, altura, cor, corDeHoje) {
  const e = altura / 52;
  const x = (lado - 39.5 * e) / 2;
  const y = (lado - altura) / 2;
  return `<g transform="translate(${x} ${y}) scale(${e})" fill="${cor}">
    <rect width="11" height="52" rx="5.5"/>
    <circle cx="17" cy="26" r="5.5"/><circle cx="25.5" cy="16" r="5.5"/><circle cx="34" cy="6" r="5.5"/><circle cx="25.5" cy="36" r="5.5"/>
    <circle cx="34" cy="46" r="5.5" fill="${corDeHoje}"/>
  </g>`;
}

/** `escala`: quanto do ícone o K ocupa. O maskable precisa caber na zona segura (80%). */
function icone(lado, escala, cantos = 0) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${lado}" height="${lado}">
    <defs><linearGradient id="f" x1="0.2" y1="0" x2="0.8" y2="1"><stop stop-color="${CLARO}"/><stop offset="1" stop-color="${ESCURO}"/></linearGradient></defs>
    <rect width="${lado}" height="${lado}" rx="${lado * cantos}" fill="url(#f)"/>
    ${simbolo(lado, lado * escala, "#fff", HOJE)}
  </svg>`);
}

const gravar = (svg, arquivo) => sharp(svg).png({ compressionLevel: 9 }).toFile(arquivo);

// O Android e o iOS aplicam a própria máscara: os ícones "any" e o apple-icon vão sem cantos.
await gravar(icone(192, 0.56), "public/icones/icone-192.png");
await gravar(icone(512, 0.56), "public/icones/icone-512.png");
await gravar(icone(512, 0.44), "public/icones/icone-maskable-512.png");
await gravar(icone(180, 0.56), "src/app/apple-icon.png");
// Aba do navegador: com cantos e o K maior, para ler a 16 px.
await gravar(icone(48, 0.7, 0.24), "src/app/icon.png");
// Badge da barra de status do Android: só o alfa importa (o K em branco).
await gravar(
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96">${simbolo(96, 78, "#fff", "#fff")}</svg>`),
  "public/icones/badge-96.png",
);
console.log("Ícones gerados.");
