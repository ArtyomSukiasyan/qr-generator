import QRCode from 'qrcode';

export interface QrOptions {
  /** Data URL / URL of the image to place in the center. */
  logoSrc?: string | null;
  /** Output size in pixels. */
  size?: number;
  /** Logo size as a fraction of the QR width (0–1). */
  logoRatio?: number;
  dark?: string;
  light?: string;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not load the image'));
    img.src = src;
  });
}

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Draws a QR code for `text` onto `canvas`, with an optional logo in the center.
 * Uses error correction level "H" (~30% recoverable) so the logo doesn't break scanning.
 */
export async function generateQr(
  canvas: HTMLCanvasElement,
  text: string,
  { logoSrc, size = 512, logoRatio = 0.22, dark = '#000000', light = '#ffffff' }: QrOptions = {}
): Promise<void> {
  await QRCode.toCanvas(canvas, text, {
    errorCorrectionLevel: 'H',
    width: size,
    margin: 2,
    color: { dark, light },
  });

  if (!logoSrc) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is not available');
  const logo = await loadImage(logoSrc);

  const box = canvas.width * logoRatio; // max logo bounding box
  const pad = box * 0.12; // white padding around the logo
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  // Fit logo inside the box preserving aspect ratio
  const scale = Math.min(box / logo.width, box / logo.height);
  const w = logo.width * scale;
  const h = logo.height * scale;

  // White rounded background behind the logo
  ctx.fillStyle = light;
  roundedRect(ctx, cx - w / 2 - pad, cy - h / 2 - pad, w + pad * 2, h + pad * 2, pad);
  ctx.fill();

  ctx.drawImage(logo, cx - w / 2, cy - h / 2, w, h);
}
