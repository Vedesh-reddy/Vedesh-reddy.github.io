# Vedesh Reddy Janga — portfolio

Vite + React, plain CSS. No UI framework.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

- All text (projects, experience, skills, links) lives in `src/data.js`.
- Styles and design tokens: `src/styles.css` (colours at the top in `:root`).
- Photo: `public/vedesh.png` · Project screenshots: `public/projects/` · Résumé: `public/Vedesh-Reddy-Janga-Resume.pdf`.

Deploy `dist/` to any static host (Vercel, Netlify, GitHub Pages, Replit static).

## Contact form

The "Let's Discuss" form sends messages through [Web3Forms](https://web3forms.com) (free).

1. Go to web3forms.com, enter the email that should receive messages, and copy the access key they email you.
2. `cp .env.example .env` and set `VITE_WEB3FORMS_KEY=<your key>`.
3. Rebuild. On a host like Vercel/Netlify, add the same variable in the project's environment settings.

Without a key the form still works: it opens the visitor's email app with their message filled in.
