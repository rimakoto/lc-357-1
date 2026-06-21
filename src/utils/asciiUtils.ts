export const CHAR_SETS: Record<string, string> = {
  simple: ' .:ioVM@',
  standard: " .'^\`,\":;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$",
  blocks: ' ░▒▓█',
  numbers: ' 0123456789',
  ascii: ' .:-=+*#%@',
};

export const CHAR_SET_NAMES: Record<string, string> = {
  simple: '简单',
  standard: '标准',
  blocks: '方块',
  numbers: '数字',
  ascii: 'ASCII',
};

export function imageToAscii(
  image: HTMLImageElement,
  density: number,
  charSet: string,
  invert: boolean = false
): string {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) return '';

  const cols = Math.max(10, Math.floor(density * 2));
  const aspectRatio = image.height / image.width;
  const rows = Math.floor(cols * aspectRatio * 0.55);

  canvas.width = cols;
  canvas.height = rows;

  ctx.drawImage(image, 0, 0, cols, rows);

  const imageData = ctx.getImageData(0, 0, cols, rows);
  const pixels = imageData.data;

  let asciiText = '';

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];

      const gray = 0.299 * r + 0.587 * g + 0.114 * b;

      let charIndex = Math.floor((gray / 255) * (charSet.length - 1));
      if (invert) {
        charIndex = charSet.length - 1 - charIndex;
      }
      charIndex = Math.max(0, Math.min(charSet.length - 1, charIndex));

      asciiText += charSet[charIndex];
    }
    asciiText += '\n';
  }

  return asciiText;
}

export function exportAsciiAsImage(
  asciiText: string,
  fontSize: number = 12,
  bgColor: string = '#0a0a0f',
  textColor: string = '#00ff88'
): string {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) return '';

  const lines = asciiText.split('\n');
  const maxLineLength = Math.max(...lines.map(line => line.length));

  ctx.font = `${fontSize}px monospace`;
  const charWidth = ctx.measureText('M').width;
  const lineHeight = fontSize * 1.2;

  canvas.width = maxLineLength * charWidth + 20;
  canvas.height = lines.length * lineHeight + 20;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = `${fontSize}px monospace`;
  ctx.fillStyle = textColor;
  ctx.textBaseline = 'top';

  lines.forEach((line, index) => {
    ctx.fillText(line, 10, 10 + index * lineHeight);
  });

  return canvas.toDataURL('image/png');
}
