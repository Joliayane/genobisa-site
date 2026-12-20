# Markcel · Educational Tour Website

A static site (plain HTML, CSS, JS), no build step needed.

## Add your photos
Drop images into the `images/` folder using these exact names. Each placeholder disappears automatically once the file exists.

| File | Where it shows |
|------|----------------|
| `hero.jpg` | Home section |
| `me.jpg` | About section |
| `jairosoft-1.jpg` | Jairosoft tour |
| `notes-jairosoft.jpg` | Jairosoft notes photo |
| `pldt-1.jpg` | PLDT VITRO tour |
| `notes-pldt.jpg` | PLDT VITRO notes photo |
| `gallery-1.jpg` to `gallery-8.jpg` | Gallery |

Other extensions (png, webp) work too, just change the file name in `index.html`.

## Deploy to Vercel
**Option A: Drag and drop**
1. Go to vercel.com/new and sign in.
2. Upload this folder (or push it to GitHub and import the repo).
3. Framework preset: **Other**. Leave build command and output directory empty.
4. Click Deploy.

**Option B: CLI**
```bash
npm i -g vercel
cd markcel-site
vercel --prod
```

## Customize
- Colors are CSS variables at the top of `styles.css`.
- The contact form is a demo. Connect it to Formspree or Vercel Functions to receive messages.
