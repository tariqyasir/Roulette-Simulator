/*
 * Generates every raster image the web client uses (backgrounds, lobby cards,
 * logos, badges) from code, so the repository ships no third-party artwork.
 *
 *   node scripts/generate-art.cjs [path-to-sharp]
 *
 * Needs the `sharp` package (npm i -D sharp, or pass a path to an installed copy).
 * File names and pixel sizes match what the components import.
 */
const fs = require("fs");
const path = require("path");
const sharp = require(process.argv[2] || "sharp");

const root = path.join(__dirname, "..");
const img = (p) => path.join(root, "src/assets/img", p);
const pub = (p) => path.join(root, "public", p);

// European wheel order, clockwise from zero.
const ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const GOLD = "#d9b45a";
const FONT = "Georgia, 'Times New Roman', serif";
const SANS = "Arial, Helvetica, sans-serif";

const polar = (cx, cy, r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];

/** A roulette wheel drawn from paths: pockets, numbers, rims and a hub. */
function wheel(cx, cy, r, { opacity = 1, numbers = true } = {}) {
  const step = (2 * Math.PI) / 37;
  const inner = r * 0.62;
  let s = `<g opacity="${opacity}">`;
  s += `<circle cx="${cx}" cy="${cy}" r="${r * 1.08}" fill="#3b2412" stroke="${GOLD}" stroke-width="${r * 0.02}"/>`;
  ORDER.forEach((n, i) => {
    const a0 = i * step - step / 2;
    const a1 = a0 + step;
    const [x0, y0] = polar(cx, cy, r, a0);
    const [x1, y1] = polar(cx, cy, r, a1);
    const [x2, y2] = polar(cx, cy, inner, a1);
    const [x3, y3] = polar(cx, cy, inner, a0);
    const fill = n === 0 ? "#127a3a" : RED.has(n) ? "#b3122e" : "#141414";
    s += `<path d="M${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1} L${x2},${y2} A${inner},${inner} 0 0 0 ${x3},${y3} Z" fill="${fill}" stroke="${GOLD}" stroke-width="${r * 0.006}"/>`;
    if (numbers) {
      const [tx, ty] = polar(cx, cy, r * 0.87, i * step);
      const deg = (i * step * 180) / Math.PI;
      s += `<text x="${tx}" y="${ty}" fill="#fff" font-family="${SANS}" font-weight="700" font-size="${r * 0.085}" text-anchor="middle" dominant-baseline="central" transform="rotate(${deg} ${tx} ${ty})">${n}</text>`;
    }
  });
  s += `<circle cx="${cx}" cy="${cy}" r="${inner}" fill="#5a3a1c" stroke="${GOLD}" stroke-width="${r * 0.015}"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${inner * 0.55}" fill="#2a1a0c" stroke="${GOLD}" stroke-width="${r * 0.01}"/>`;
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2;
    const [x, y] = polar(cx, cy, inner * 0.9, a);
    s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${GOLD}" stroke-width="${r * 0.03}" stroke-linecap="round"/>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${r * 0.07}" fill="${GOLD}"/>`;
  const [bx, by] = polar(cx, cy, r * 0.72, step * 5);
  s += `<circle cx="${bx}" cy="${by}" r="${r * 0.035}" fill="#f4f4f4"/>`;
  return s + "</g>";
}

const svg = (w, h, body, defs = "") =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>${body}</svg>`);

const goldGradient = `<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c1"/><stop offset="0.5" stop-color="${GOLD}"/><stop offset="1" stop-color="#8a6420"/></linearGradient>`;

function feltBackground(w, h, { center = "#0f4a2c", edge = "#040d08", wheelSize = 0.42, wheelOpacity = 0.18 } = {}) {
  const defs = `<radialGradient id="bg" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stop-color="${center}"/><stop offset="1" stop-color="${edge}"/></radialGradient>`;
  const r = Math.min(w, h) * wheelSize;
  const body =
    `<rect width="${w}" height="${h}" fill="url(#bg)"/>` +
    (wheelOpacity > 0 ? wheel(w / 2, h / 2, r, { opacity: wheelOpacity, numbers: false }) : "") +
    `<rect x="${w * 0.02}" y="${h * 0.02}" width="${w * 0.96}" height="${h * 0.96}" fill="none" stroke="${GOLD}" stroke-opacity="0.25" stroke-width="${Math.max(2, Math.min(w, h) * 0.004)}" rx="${Math.min(w, h) * 0.02}"/>`;
  return svg(w, h, body, defs);
}

function wordmark(w, h, { title = "ROULETTE", sub = "SIMULATOR", withWheel = false } = {}) {
  let body = "";
  let textY = h * 0.55;
  let size = Math.min(h * 0.5, w / (title.length * 0.72));
  if (withWheel) {
    const r = Math.min(w, h) * 0.3;
    body += wheel(w / 2, h * 0.36, r);
    textY = h * 0.8;
    size = Math.min(h * 0.12, w / (title.length * 0.72));
  }
  body += `<text x="${w / 2}" y="${textY}" fill="url(#gold)" font-family="${FONT}" font-weight="700" font-size="${size}" letter-spacing="${size * 0.06}" text-anchor="middle">${title}</text>`;
  if (sub) {
    body += `<text x="${w / 2}" y="${textY + size * 0.78}" fill="#f2e2b0" font-family="${SANS}" font-weight="700" font-size="${size * 0.38}" letter-spacing="${size * 0.18}" text-anchor="middle">${sub}</text>`;
  }
  return svg(w, h, body, goldGradient);
}

function monogram(w, h) {
  const r = Math.min(w, h) * 0.46;
  const body =
    `<circle cx="${w / 2}" cy="${h / 2}" r="${r}" fill="#0f4a2c" stroke="url(#gold)" stroke-width="${r * 0.1}"/>` +
    `<text x="${w / 2}" y="${h / 2}" fill="url(#gold)" font-family="${FONT}" font-weight="700" font-size="${r * 0.95}" text-anchor="middle" dominant-baseline="central">RS</text>`;
  return svg(w, h, body, goldGradient);
}

function lobbyCard(w, h, name, c1, c2) {
  const defs = `${goldGradient}<linearGradient id="card" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
  const body =
    `<rect width="${w}" height="${h}" fill="url(#card)"/>` +
    wheel(w * 0.75, h * 0.5, h * 0.38) +
    `<text x="${w * 0.07}" y="${h * 0.42}" fill="url(#gold)" font-family="${FONT}" font-weight="700" font-size="${h * 0.1}">${name}</text>` +
    `<text x="${w * 0.07}" y="${h * 0.56}" fill="#f2e2b0" font-family="${SANS}" font-weight="700" font-size="${h * 0.055}" letter-spacing="${h * 0.012}">ROULETTE TABLE</text>` +
    `<text x="${w * 0.07}" y="${h * 0.86}" fill="#ffffff" fill-opacity="0.7" font-family="${SANS}" font-size="${h * 0.045}">Play money only</text>`;
  return svg(w, h, body, defs);
}

// Lobby banners are stretched behind the table list, so they carry no text.
function banner(w, h, c1, c2) {
  const defs = `<linearGradient id="ban" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
  const body =
    `<rect width="${w}" height="${h}" fill="url(#ban)"/>` +
    wheel(w * 0.82, h * 0.5, h * 0.42, { opacity: 0.25, numbers: false });
  return svg(w, h, body, defs);
}

function badge(w, h, text) {
  const body =
    `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="${h / 2 - 1}" fill="#b3122e" stroke="${GOLD}" stroke-width="2"/>` +
    `<text x="${w / 2}" y="${h / 2}" fill="#fff" font-family="${SANS}" font-weight="700" font-size="${h * 0.48}" letter-spacing="${h * 0.04}" text-anchor="middle" dominant-baseline="central">${text}</text>`;
  return svg(w, h, body);
}

function multiplier(w, h) {
  const body =
    `<text x="${w / 2}" y="${h * 0.48}" fill="url(#gold)" font-family="${FONT}" font-weight="700" font-size="${h * 0.38}" text-anchor="middle">200x</text>` +
    `<text x="${w / 2}" y="${h * 0.66}" fill="#f2e2b0" font-family="${SANS}" font-weight="700" font-size="${h * 0.075}" letter-spacing="${h * 0.012}" text-anchor="middle">LUCKY NUMBERS</text>` +
    `<line x1="${w * 0.2}" y1="${h * 0.73}" x2="${w * 0.8}" y2="${h * 0.73}" stroke="${GOLD}" stroke-width="3"/>` +
    `<text x="${w / 2}" y="${h * 0.84}" fill="#f2e2b0" font-family="${SANS}" font-size="${h * 0.055}" text-anchor="middle">PLAY MONEY ONLY</text>`;
  return svg(w, h, body, goldGradient);
}

function spinner(w, h) {
  const r = Math.min(w, h) * 0.38;
  const body =
    `<circle cx="${w / 2}" cy="${h / 2}" r="${r}" fill="none" stroke="#ffffff" stroke-opacity="0.25" stroke-width="${r * 0.18}"/>` +
    `<path d="M${w / 2},${h / 2 - r} A${r},${r} 0 0 1 ${w / 2 + r},${h / 2}" fill="none" stroke="#ffffff" stroke-width="${r * 0.18}" stroke-linecap="round"/>`;
  return svg(w, h, body);
}

/** Minimal .ico holding PNG images (supported by every current browser). */
function ico(pngs) {
  const header = Buffer.alloc(6 + 16 * pngs.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = header.length;
  pngs.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, e);
    header.writeUInt8(size >= 256 ? 0 : size, e + 1);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...pngs.map((p) => p.data)]);
}

async function write(file, buf) {
  const out = sharp(buf);
  const data = /\.jpe?g$/i.test(file)
    ? await out.jpeg({ quality: 80, mozjpeg: true }).toBuffer()
    : await out.png({ compressionLevel: 9, palette: false }).toBuffer();
  fs.writeFileSync(file, data);
  console.log(`${(data.length / 1024).toFixed(0).padStart(5)}K ${path.relative(root, file)}`);
}

(async () => {
  // Full-screen and table backgrounds.
  const backgrounds = [
    ["RouletteRoyale_Background.jpg", 3000, 1687],
    ["RouletteRoyale_Landscape.jpg", 3000, 1687],
    ["RouletteRoyale_portrait.jpg", 900, 1672],
    ["Desktop-BG.jpg", 4374, 2734],
    ["Goldy_background_Desktop_1500.jpg", 1500, 950],
    ["background.jpg", 1920, 1080],
    ["background.png", 1920, 1044],
  ];
  for (const [f, w, h] of backgrounds) await write(img(f), feltBackground(w, h));
  await write(img("landscape_board_image.jpg"), feltBackground(1620, 2682, { wheelOpacity: 0 }));
  await write(img("loby/blackbg.jpg"), feltBackground(1653, 3057, { center: "#15151a", edge: "#050505", wheelOpacity: 0.08 }));
  await write(img("BG_BonusGame.jpg"), feltBackground(1303, 832, { center: "#4a1a5c", edge: "#0d0612", wheelOpacity: 0.25 }));
  await write(img("modal_background.png"), feltBackground(2416, 2416, { center: "#13251b", edge: "#050a07", wheelOpacity: 0.06 }));
  await write(pub("assets/img/background.jpg"), feltBackground(1200, 600));

  // Lobby banners.
  await write(img("loby/MainBG1.png"), banner(1930, 958, "#06140c", "#0f4a2c"));
  await write(img("loby/MainBG2.png"), banner(1750, 426, "#140606", "#5a1020"));
  await write(img("loby/MainBG3.png"), banner(1751, 426, "#06081a", "#1a2a6a"));
  await write(pub("assets/img/MainBG1.png"), banner(1934, 1288, "#06140c", "#0f4a2c"));

  // Lobby table cards (file names are what the lobby imports).
  const cards = [
    ["ClassicRoulette.png", "Classic", "#0f4a2c", "#04140b"],
    ["DarkMagic.png", "Dark Magic", "#2a1040", "#07030d"],
    ["FairyWheel.png", "Fairy Wheel", "#1a4a5a", "#051418"],
    ["HottiesRoulette.png", "Ruby Table", "#6a0f22", "#170307"],
    ["NaughtyPink.png", "Pink Lounge", "#7a1a5a", "#1a0514"],
    ["PalmCasino.png", "Palm Table", "#2a5a1a", "#081405"],
    ["RoyalCasino.png", "Royal Table", "#5a4210", "#140f03"],
    ["SkyLounge.png", "Sky Lounge", "#163a7a", "#040b1a"],
  ];
  for (const [f, name, c1, c2] of cards) await write(img(`loby/${f}`), lobbyCard(748, 416, name, c1, c2));

  // Logos and titles.
  await write(img("RouletteRoyale_logo.png"), wordmark(1000, 947, { withWheel: true }));
  await write(img("logo-1.png"), wordmark(276, 351, { withWheel: true }));
  await write(img("logo.png"), wordmark(279, 158));
  await write(img("logo-clip.png"), wordmark(592, 184));
  await write(img("logopng1.png"), wordmark(777, 257));
  await write(img("loby/HeaderTitle.png"), wordmark(892, 99, { title: "ROULETTE SIMULATOR", sub: "" }));
  await write(img("Group 16387.png"), monogram(244, 244));
  await write(img("loby/Logo.png"), monogram(61, 61));
  await write(pub("logo.png"), monogram(114, 118));
  await write(pub("logo192.png"), monogram(192, 192));
  await write(pub("logo512.png"), monogram(512, 512));
  const icoPngs = [];
  for (const size of [16, 32, 48]) {
    icoPngs.push({ size, data: await sharp(monogram(size, size)).png().toBuffer() });
  }
  fs.writeFileSync(pub("favicon.ico"), ico(icoPngs));
  console.log("      public/favicon.ico");

  // Badges and small UI art.
  await write(img("LIVE_ok.png"), badge(206, 54, "SIMULATED"));
  await write(img("45x.png"), multiplier(645, 527));
  await write(img("04.png"), spinner(85, 85));
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
