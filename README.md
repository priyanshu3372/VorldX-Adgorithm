# Vorldx Adgorithm Lab — Website

Marketing site for Vorldx Adgorithm Lab, built with **React 18 + Vite**, React Router,
Framer Motion, Tailwind CSS (utilities only) and Spline / Vanta for 3D backgrounds.

## Getting started

Requires Node.js 18+.

```bash
npm install
npm run dev              # start the dev server
npm run build            # production build into dist/
npm run build:prerender  # build + prerender every route with react-snap (for SEO)
npm run preview          # serve the production build locally
```

## Pages

| Route       | File                     |
|-------------|--------------------------|
| `/`         | `src/pages/Home.jsx`     |
| `/about`    | `src/pages/About.jsx`    |
| `/services` | `src/pages/Services.jsx` |
| `/pricing`  | `src/pages/Pricing.jsx`  |
| `/blog`     | `src/pages/Blog.jsx`     |
| `/careers`  | `src/pages/Careers.jsx`  |
| `/contact`  | `src/pages/Contact.jsx`  |
| `*`         | `src/pages/NotFound.jsx` |

## Project structure

```
├── index.html              ← HTML shell + default meta tags
├── assets/                 ← static files served from "/" (Vite publicDir):
│                              logos, icons, photos, robots.txt, sitemap.xml, .htaccess
├── src/
│   ├── main.jsx            ← app entry: providers + global styles
│   ├── App.jsx             ← routes and page transitions
│   ├── pages/              ← one component per route
│   ├── components/         ← shared layout & effects (Navbar, Footer, SEO, backgrounds…)
│   │   └── ui/             ← small reusable UI primitives (shadcn-style)
│   ├── context/            ← React context (ModalContext)
│   ├── hooks/              ← custom hooks
│   ├── lib/                ← helpers (cn())
│   ├── data/               ← page content (service cards, plans, jobs…)
│   ├── assets/             ← images imported directly by components (bundled by Vite)
│   └── styles/
│       ├── style.css       ← base theme; colour variables live in :root
│       ├── app.css         ← component / page styles
│       └── tailwind.css    ← Tailwind directives (preflight disabled)
└── scripts/
    └── image-tools/        ← one-off Python (Pillow / rembg) scripts used to prepare icons
```

## Customizing

- **Colours / fonts:** CSS variables at the top of `src/styles/style.css`.
- **Page content:** `src/data/cards.js` and the individual files in `src/pages/`.
- **SEO tags per page:** the `<SEO>` component at the top of each page.

## Deployment

Upload the contents of `dist/`. The bundled `.htaccess` rewrites every route to
`index.html` so client-side routing works on Apache hosts.
