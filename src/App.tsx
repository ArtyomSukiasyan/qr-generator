import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { generateQr } from './generateQr';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [link, setLink] = useState('https://example.com');
  const [logoSrc, setLogoSrc] = useState<string | null>(null);
  const [logoName, setLogoName] = useState('');
  const [logoSize, setLogoSize] = useState(22);
  const [error, setError] = useState('');

  // Regenerate whenever inputs change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!link.trim()) {
      setError('Enter a link');
      return;
    }
    setError('');
    generateQr(canvas, link.trim(), { logoSrc, logoRatio: logoSize / 100 }).catch((e: unknown) =>
      setError(e instanceof Error ? e.message : String(e))
    );
  }, [link, logoSrc, logoSize]);

  function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setLogoSrc(reader.result as string);
      setLogoName(file.name);
    };
    reader.readAsDataURL(file);
  }

  function removeLogo() {
    setLogoSrc(null);
    setLogoName('');
  }

  function download() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'qr-code.png';
    a.click();
  }

  return (
    <main className="app">
      <h1>QR Generator</h1>

      <div className="layout">
        <section className="controls">
          <label>
            Link
            <input
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://your-site.com"
            />
          </label>

          <label>
            Center image
            <input type="file" accept="image/*" onChange={handleFile} />
          </label>
          {logoName && (
            <div className="logo-row">
              <span>{logoName}</span>
              <button type="button" className="link-btn" onClick={removeLogo}>
                Remove
              </button>
            </div>
          )}

          <label>
            Image size: {logoSize}%
            <input
              type="range"
              min="10"
              max="25"
              value={logoSize}
              onChange={(e) => setLogoSize(Number(e.target.value))}
              disabled={!logoSrc}
            />
          </label>

          {error && <p className="error">{error}</p>}
        </section>

        <section className="preview">
          <canvas ref={canvasRef} />
          <button type="button" onClick={download} disabled={!!error}>
            Download PNG
          </button>
        </section>
      </div>
    </main>
  );
}
