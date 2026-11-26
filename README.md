# QR Generator

A small web app that turns a link into a QR code, with an optional image (e.g. a logo) placed in the center.

Everything runs in the browser — no backend, and uploaded images never leave your machine.

## Features

- Live QR preview as you type the link
- Upload any image to place in the center of the code (aspect ratio is preserved, with a white rounded background)
- Adjustable center image size (10–25% of the QR width)
- Download the result as a 512×512 PNG

The QR code uses the highest error-correction level (**H**, ~30% of the code can be lost), which is what keeps it scannable with an image covering the middle. The image size is capped at 25% to stay safely within that limit.

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for dev server and build
- [`qrcode`](https://www.npmjs.com/package/qrcode) for QR generation, drawn onto a `<canvas>`

## Getting started

Requires [Node.js](https://nodejs.org/) (a recent LTS or newer).

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Scripts

| Command             | Description                                   |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the dev server with hot reload          |
| `npm run build`     | Type-check and build for production (`dist/`) |
| `npm run preview`   | Serve the production build locally            |
| `npm run typecheck` | Run the TypeScript type check only            |

The `dist/` folder is static files, so it can be hosted anywhere (GitHub Pages, Netlify, Vercel, S3, etc.).

## Project structure

```
src/
  main.tsx        App entry point
  App.tsx         UI: link input, image upload, size slider, preview, download
  generateQr.ts   Draws the QR code and the center image onto a canvas
  styles.css      Styles
```

## Tips

- Always test-scan the code before printing, especially with large or busy images.
- Images with a transparent or simple background look best in the center.
