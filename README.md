# Sampanna Portfolio

This is your original portfolio reorganized into a Vite project. The original HTML, design, styling, animations, language toggle, theme toggle, and embedded images are preserved.

## Run locally

1. Install Node.js (if not already installed).
2. Open this folder in VS Code.
3. Open the terminal in this folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build for Cloudflare Pages

```bash
npm run build
```

Cloudflare Pages settings:
- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

## Project structure

```text
sampanna-portfolio/
├── public/
├── src/
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
├── package-lock.json  # created after npm install
├── .gitignore
└── README.md
```

Note: Your contact form currently validates fields but does not actually send messages. Connect a form service or backend before relying on it for inquiries. Replace the placeholder email address in the contact section.
