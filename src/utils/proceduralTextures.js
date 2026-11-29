import * as THREE from 'three';

const textureCache = new Map();

function canCreateCanvas() {
  return typeof document !== 'undefined' && typeof document.createElement === 'function';
}

function makeCanvas(size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

function wrapRepeat(tex, rx = 1, ry = 1) {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.needsUpdate = true;
  return tex;
}

export function getAsphaltTextures(repeatX = 4, repeatY = 4) {
  const key = `asphalt-${repeatX}-${repeatY}`;
  if (textureCache.has(key)) return textureCache.get(key);
  if (!canCreateCanvas()) return { map: null, bumpMap: null };

  const size = 256;
  const colorCanvas = makeCanvas(size);
  const bumpCanvas = makeCanvas(size);
  const cCtx = colorCanvas.getContext('2d');
  const bCtx = bumpCanvas.getContext('2d');

  cCtx.fillStyle = '#1f242b';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Fine mineral aggregate speckle
  for (let i = 0; i < 6500; i += 1) {
    const x = (i * 73) % size;
    const y = (i * 137 + Math.floor(i / 4)) % size;
    const shade = 24 + ((i * 19) % 28);
    cCtx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 9})`;
    cCtx.fillRect(x, y, 2, 2);

    const b = 95 + ((i * 29) % 75);
    bCtx.fillStyle = `rgb(${b},${b},${b})`;
    bCtx.fillRect(x, y, 2, 2);
  }

  const map = wrapRepeat(new THREE.CanvasTexture(colorCanvas), repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = wrapRepeat(new THREE.CanvasTexture(bumpCanvas), repeatX, repeatY);

  const res = { map, bumpMap };
  textureCache.set(key, res);
  return res;
}

export function getGrassTextures(repeatX = 12, repeatY = 12) {
  const key = `grass-${repeatX}-${repeatY}`;
  if (textureCache.has(key)) return textureCache.get(key);
  if (!canCreateCanvas()) return { map: null, bumpMap: null };

  const size = 256;
  const colorCanvas = makeCanvas(size);
  const bumpCanvas = makeCanvas(size);
  const cCtx = colorCanvas.getContext('2d');
  const bCtx = bumpCanvas.getContext('2d');

  cCtx.fillStyle = '#4c8c42';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#7f7f7f';
  bCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 5500; i += 1) {
    const x = (i * 97) % size;
    const y = (i * 53 + Math.floor(i / 3)) % size;
    const g = 115 + ((i * 23) % 52);
    const r = 64 + ((i * 13) % 28);
    const b = 48 + ((i * 11) % 22);
    cCtx.fillStyle = `rgb(${r},${g},${b})`;
    cCtx.fillRect(x, y, 2, 3);

    const bv = 90 + ((i * 31) % 90);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, y, 2, 2);
  }

  const map = wrapRepeat(new THREE.CanvasTexture(colorCanvas), repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = wrapRepeat(new THREE.CanvasTexture(bumpCanvas), repeatX, repeatY);

  const res = { map, bumpMap };
  textureCache.set(key, res);
  return res;
}

export function getPaverTextures(repeatX = 6, repeatY = 2) {
  const key = `paver-${repeatX}-${repeatY}`;
  if (textureCache.has(key)) return textureCache.get(key);
  if (!canCreateCanvas()) return { map: null, bumpMap: null };

  const size = 256;
  const colorCanvas = makeCanvas(size);
  const bumpCanvas = makeCanvas(size);
  const cCtx = colorCanvas.getContext('2d');
  const bCtx = bumpCanvas.getContext('2d');

  cCtx.fillStyle = '#cbd5e1';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#555555';
  bCtx.fillRect(0, 0, size, size);

  const tileW = 32;
  const tileH = 16;
  for (let row = 0; row < size / tileH; row += 1) {
    const offset = (row % 2) * (tileW / 2);
    for (let col = -1; col < size / tileW + 1; col += 1) {
      const x = col * tileW + offset;
      const y = row * tileH;
      const tone = 216 + (((row * 7 + col * 11) & 3) * 7);
      cCtx.fillStyle = `rgb(${tone}, ${tone - 3}, ${tone - 8})`;
      cCtx.fillRect(x + 1.5, y + 1.5, tileW - 3, tileH - 3);
      bCtx.fillStyle = '#dcdcdc';
      bCtx.fillRect(x + 1.5, y + 1.5, tileW - 3, tileH - 3);
    }
  }

  const map = wrapRepeat(new THREE.CanvasTexture(colorCanvas), repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = wrapRepeat(new THREE.CanvasTexture(bumpCanvas), repeatX, repeatY);

  const res = { map, bumpMap };
  textureCache.set(key, res);
  return res;
}

export function getConcreteTextures(repeatX = 3, repeatY = 2) {
  const key = `concrete-${repeatX}-${repeatY}`;
  if (textureCache.has(key)) return textureCache.get(key);
  if (!canCreateCanvas()) return { map: null, bumpMap: null };

  const size = 256;
  const colorCanvas = makeCanvas(size);
  const bumpCanvas = makeCanvas(size);
  const cCtx = colorCanvas.getContext('2d');
  const bCtx = bumpCanvas.getContext('2d');

  cCtx.fillStyle = '#e8e4dc';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 3200; i += 1) {
    const x = (i * 61) % size;
    const y = (i * 89) % size;
    const v = 218 + ((i * 17) % 24);
    cCtx.fillStyle = `rgb(${v},${v - 2},${v - 6})`;
    cCtx.fillRect(x, y, 3, 2);
    const bv = 110 + ((i * 23) % 45);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, y, 2, 2);
  }

  const map = wrapRepeat(new THREE.CanvasTexture(colorCanvas), repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = wrapRepeat(new THREE.CanvasTexture(bumpCanvas), repeatX, repeatY);

  const res = { map, bumpMap };
  textureCache.set(key, res);
  return res;
}

export function getWoodTextures(repeatX = 1, repeatY = 2) {
  const key = `wood-${repeatX}-${repeatY}`;
  if (textureCache.has(key)) return textureCache.get(key);
  if (!canCreateCanvas()) return { map: null, bumpMap: null };

  const size = 256;
  const colorCanvas = makeCanvas(size);
  const bumpCanvas = makeCanvas(size);
  const cCtx = colorCanvas.getContext('2d');
  const bCtx = bumpCanvas.getContext('2d');

  cCtx.fillStyle = '#8b5a2b';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  for (let x = 0; x < size; x += 4) {
    const tone = 118 + ((x * 13) % 34);
    cCtx.fillStyle = `rgb(${tone + 20}, ${Math.floor(tone * 0.72)}, ${Math.floor(tone * 0.4)})`;
    cCtx.fillRect(x, 0, 3, size);
    const bv = 100 + ((x * 17) % 55);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, 0, 2, size);
  }

  const map = wrapRepeat(new THREE.CanvasTexture(colorCanvas), repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = wrapRepeat(new THREE.CanvasTexture(bumpCanvas), repeatX, repeatY);

  const res = { map, bumpMap };
  textureCache.set(key, res);
  return res;
}

export function getWaterBumpTexture() {
  const key = 'water-bump';
  if (textureCache.has(key)) return textureCache.get(key);
  if (!canCreateCanvas()) return null;

  const size = 256;
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      const wave =
        Math.sin(x * 0.14 + y * 0.06) * 28 + Math.cos(y * 0.18 - x * 0.05) * 24;
      const v = Math.max(0, Math.min(255, Math.round(128 + wave)));
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 2, 2);
    }
  }

  const tex = wrapRepeat(new THREE.CanvasTexture(canvas), 3, 2);
  textureCache.set(key, tex);
  return tex;
}
