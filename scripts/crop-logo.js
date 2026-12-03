const sharp = require("sharp");
const path = require("path");

const SRC = "public/brand/rv-logo-metallic.png";

/**
 * Flood-fill from edges to knock out the charcoal plate + soft shadow halo,
 * leaving a transparent metallic lockup/monogram for on-site use.
 */
async function removePlate(
  inputBuffer,
  { maxLuma = 90, maxChroma = 45, expand = 2, square = false } = {}
) {
  const { data, info } = await sharp(inputBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const px = Buffer.from(data);
  const visited = new Uint8Array(w * h);
  const stack = [];

  const luma = (i) =>
    0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2];
  const chroma = (i) => {
    const r = px[i];
    const g = px[i + 1];
    const b = px[i + 2];
    return Math.max(r, g, b) - Math.min(r, g, b);
  };
  const isPlate = (idx) => {
    const i = idx * 4;
    return luma(i) <= maxLuma && chroma(i) <= maxChroma;
  };

  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const idx = y * w + x;
    if (visited[idx] || !isPlate(idx)) return;
    visited[idx] = 1;
    stack.push(idx);
  };

  for (let x = 0; x < w; x++) {
    push(x, 0);
    push(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    push(0, y);
    push(w - 1, y);
  }

  while (stack.length) {
    const idx = stack.pop();
    const x = idx % w;
    const y = (idx - x) / w;
    push(x + 1, y);
    push(x - 1, y);
    push(x, y + 1);
    push(x, y - 1);
  }

  const kill = new Uint8Array(visited);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      if (visited[idx]) continue;
      let near = false;
      for (let dy = -expand; dy <= expand && !near; dy++) {
        for (let dx = -expand; dx <= expand; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          if (visited[ny * w + nx]) near = true;
        }
      }
      const i = idx * 4;
      if (near && luma(i) < 100 && chroma(i) < 50) kill[idx] = 1;
    }
  }

  for (let i = 0; i < w * h; i++) {
    if (kill[i] || px[i * 4 + 3] < 12) {
      px[i * 4] = 0;
      px[i * 4 + 1] = 0;
      px[i * 4 + 2] = 0;
      px[i * 4 + 3] = 0;
    }
  }

  // Soften alpha edge
  const alpha = Buffer.alloc(w * h);
  for (let i = 0; i < w * h; i++) alpha[i] = px[i * 4 + 3];
  const softAlpha = await sharp(alpha, {
    raw: { width: w, height: h, channels: 1 },
  })
    .blur(0.8)
    .raw()
    .toBuffer();
  for (let i = 0; i < w * h; i++) {
    const a = softAlpha[i];
    if (a < 8) {
      px[i * 4] = 0;
      px[i * 4 + 1] = 0;
      px[i * 4 + 2] = 0;
      px[i * 4 + 3] = 0;
    } else {
      px[i * 4 + 3] = a;
    }
  }

  let img = sharp(px, {
    raw: { width: w, height: h, channels: 4 },
  }).trim({ threshold: 5 });

  if (square) {
    img = img.resize(512, 512, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    });
  }

  return img.png();
}

(async () => {
  const lockupOpaque = await sharp(SRC)
    .extract({ left: 0, top: 0, width: 1024, height: 460 })
    .png()
    .toBuffer();

  const monogramOpaque = await sharp(SRC)
    .extract({ left: 240, top: 20, width: 540, height: 310 })
    .png()
    .toBuffer();

  await (
    await removePlate(lockupOpaque, { maxLuma: 90 })
  ).toFile("public/brand/rv-logo.png");

  await (
    await removePlate(monogramOpaque, { maxLuma: 88, square: true })
  ).toFile("public/brand/rv-monogram-metal.png");

  await sharp("public/brand/rv-monogram-metal.png")
    .resize(160, 160, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .extend({
      top: 10,
      bottom: 10,
      left: 10,
      right: 10,
      background: { r: 11, g: 13, b: 15, alpha: 1 },
    })
    .flatten({ background: "#0B0D0F" })
    .png()
    .toFile("public/brand/apple-touch-icon.png");

  await sharp("public/brand/apple-touch-icon.png")
    .resize(64, 64)
    .png()
    .toFile("public/brand/rv-favicon.png");

  await sharp("public/brand/apple-touch-icon.png")
    .resize(32, 32)
    .png()
    .toFile("src/app/icon.png");

  // Opaque lockup for email clients
  await sharp(lockupOpaque).png().toFile("public/brand/rv-logo-lockup.png");

  for (const f of [
    "public/brand/rv-logo.png",
    "public/brand/rv-monogram-metal.png",
    "public/brand/rv-favicon.png",
    "src/app/icon.png",
  ]) {
    const m = await sharp(f).metadata();
    console.log(
      path.basename(f),
      `${m.width}x${m.height}`,
      `alpha=${m.hasAlpha}`
    );
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
