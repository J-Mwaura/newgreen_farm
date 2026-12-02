import {
  CanvasTexture,
  RepeatWrapping,
  SRGBColorSpace,
  NoColorSpace
} from 'three';

const TEXTURE_SIZE = 1024;

// Generate reproducible random values
function createRandom(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// Create a canvas for texture generation
function createCanvas() {
  const canvas = document.createElement('canvas');

  canvas.width = TEXTURE_SIZE;
  canvas.height = TEXTURE_SIZE;

  const context = canvas.getContext('2d');

  if (!context) {
    throw new Error('Unable to create onion texture canvas');
  }

  return { canvas, context };
}

// Generate the onion skin colour texture
export function createOnionTexture(): CanvasTexture {

  const { canvas, context } = createCanvas();
  const random = createRandom(42);

  const width = canvas.width;
  const height = canvas.height;

  // Base skin colour
  const gradient = context.createLinearGradient(
    0, 0, 0, height
  );

  gradient.addColorStop(0, '#96703c');
  gradient.addColorStop(0.15, '#b9833e');
  gradient.addColorStop(0.40, '#d5a35b');
  gradient.addColorStop(0.65, '#c99448');
  gradient.addColorStop(0.85, '#b27b35');
  gradient.addColorStop(1, '#896032');

  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  // Natural vertical skin bands
  for (let i = 0; i < 180; i++) {

    const x = random() * width;
    const bandWidth = 2 + random() * 18;

    context.fillStyle =
      random() > 0.5
        ? `rgba(255, 220, 150, ${random() * 0.12})`
        : `rgba(95, 48, 12, ${random() * 0.12})`;

    context.fillRect(x, 0, bandWidth, height);
  }

  // Fine vertical onion fibres
  for (let i = 0; i < 550; i++) {

    const x = random() * width;
    const curve = (random() - 0.5) * 14;

    context.beginPath();

    context.moveTo(x, 0);

    context.bezierCurveTo(
      x + curve,
      height * 0.30,
      x - curve,
      height * 0.70,
      x,
      height
    );

    context.strokeStyle =
      random() > 0.5
        ? `rgba(255, 225, 170, ${random() * 0.25})`
        : `rgba(100, 55, 20, ${random() * 0.25})`;

    context.lineWidth = 0.3 + random() * 1.5;

    context.stroke();
  }

  // Small natural surface imperfections
  for (let i = 0; i < 18000; i++) {

    const x = random() * width;
    const y = random() * height;
    const size = 0.3 + random() * 1.8;

    context.fillStyle =
      random() > 0.5
        ? 'rgba(255, 235, 190, 0.08)'
        : 'rgba(75, 40, 15, 0.08)';

    context.fillRect(x, y, size, size);
  }

  const texture = new CanvasTexture(canvas);

  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.anisotropy = 8;

  return texture;
}

// Generate the onion skin bump map
export function createOnionBumpTexture(): CanvasTexture {

  const { canvas, context } = createCanvas();
  const random = createRandom(42);

  const width = canvas.width;
  const height = canvas.height;

  // Neutral surface height
  context.fillStyle = '#808080';
  context.fillRect(0, 0, width, height);

  // Fine vertical ridges
  for (let i = 0; i < 450; i++) {

    const x = random() * width;
    const curve = (random() - 0.5) * 14;

    context.beginPath();

    context.moveTo(x, 0);

    context.bezierCurveTo(
      x + curve,
      height * 0.30,
      x - curve,
      height * 0.70,
      x,
      height
    );

    const shade = Math.floor(70 + random() * 115);

    context.strokeStyle =
      `rgb(${shade}, ${shade}, ${shade})`;

    context.lineWidth = 0.5 + random() * 2;

    context.stroke();
  }

  const texture = new CanvasTexture(canvas);

  texture.colorSpace = NoColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.anisotropy = 8;

  return texture;
}