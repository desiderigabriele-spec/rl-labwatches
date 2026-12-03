// Icone del sito e immagine per i social dal logo RL Lab Watches (src/brand/rl-logo.ts).
// node scripts/icone-logo.mjs
import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";

const ts = readFileSync("src/brand/rl-logo.ts", "utf8");
const pick = (name) => JSON.parse(ts.match(new RegExp(`${name} = (".*");`))[1]);
const VB = ts.match(/LOGO_VIEWBOX = "([^"]+)"/)[1].split(" ").map(Number);
const FULL = pick("LOGO_SVG");
const MONO = pick("LOGO_MONOGRAM_SVG");
const VERDE = "#ffffff"; // fondo bianco
const CREMA = "#141311"; // logo nero caldo della palette

/** quadrato bianco con il logo nero al centro; `fill` = quota del lato occupata dal logo */
function quadrato(size, inner, fill) {
  const [x, y, w, h] = VB;
  const s = (size * fill) / Math.max(w, h);
  const tx = (size - w * s) / 2 - x * s;
  const ty = (size - h * s) / 2 - y * s;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" fill="${VERDE}"/><g color="${CREMA}" transform="translate(${tx} ${ty}) scale(${s})">${inner}</g></svg>`;
}

// icona vettoriale del sito (schede del browser): solo il monogramma, leggibile anche piccolo
writeFileSync("src/app/icon.svg", quadrato(512, MONO, 0.78));
const png = (svg, size, out) => sharp(Buffer.from(svg)).resize(size, size).png().toFile(out);
// favicon.ico (16, 32, 48 px): contenitore ICO con dentro tre PNG
const misure = [16, 32, 48];
const pngs = await Promise.all(misure.map((n) => sharp(Buffer.from(quadrato(512, MONO, 0.78))).resize(n, n).png().toBuffer()));
const testa = Buffer.alloc(6 + 16 * misure.length);
testa.writeUInt16LE(0, 0); testa.writeUInt16LE(1, 2); testa.writeUInt16LE(misure.length, 4);
let pos = testa.length;
misure.forEach((n, i) => {
  const o = 6 + 16 * i;
  testa.writeUInt8(n, o); testa.writeUInt8(n, o + 1); testa.writeUInt16LE(1, o + 4); testa.writeUInt16LE(32, o + 6);
  testa.writeUInt32LE(pngs[i].length, o + 8); testa.writeUInt32LE(pos, o + 12);
  pos += pngs[i].length;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([testa, ...pngs]));
await png(quadrato(512, MONO, 0.78), 192, "src/app/icon1.png");
await png(quadrato(512, FULL, 0.74), 180, "src/app/apple-icon.png");
await png(quadrato(512, FULL, 0.74), 192, "public/icona-192.png");
await png(quadrato(512, FULL, 0.74), 512, "public/icona-512.png");

// logo per Google (scheda dell'attività nei dati strutturati): verde su fondo chiaro, 600 px
const [x, y, w, h] = VB;
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x - 40} ${y - 40} ${w + 80} ${h + 80}" width="${w + 80}" height="${h + 80}"><rect x="${x - 40}" y="${y - 40}" width="${w + 80}" height="${h + 80}" fill="#ffffff"/><g color="#141311">${FULL}</g></svg>`;
await sharp(Buffer.from(logo)).resize(600).png().toFile("public/brand/rl-lab-watches-logo.png");
writeFileSync("public/brand/rl-lab-watches.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(" ")}"><g color="#141311">${FULL}</g></svg>`);
console.log("icone pronte");
