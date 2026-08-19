# PRYME Wellness Club

Premium editorial landing page for a boutique wellness / personal training club.

## Stack

- React 18
- TypeScript
- Vite
- Lucide React
- CSS architecture with design tokens
- GitHub Pages deployment via GitHub Actions

## Project architecture

```text
src/
├── components/
│   ├── layout/
│   │   ├── Container.tsx
│   │   ├── Footer.tsx
│   │   └── Section.tsx
│   ├── media/
│   │   └── EditorialImage.tsx
│   ├── navigation/
│   │   └── Header.tsx
│   ├── sections/
│   │   ├── About.tsx
│   │   ├── Club.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   ├── Membership.tsx
│   │   ├── Method.tsx
│   │   ├── Philosophy.tsx
│   │   ├── Stories.tsx
│   │   └── Team.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Eyebrow.tsx
│       └── Reveal.tsx
├── data/
│   ├── brand.ts
│   ├── club.ts
│   ├── gallery.ts
│   ├── memberships.ts
│   ├── navigation.ts
│   ├── services.ts
│   ├── team.ts
│   └── testimonials.ts
├── hooks/
│   └── useScrollReveal.ts
├── lib/
│   └── utils.ts
├── pages/
│   └── Home.tsx
├── styles/
│   ├── animations.css
│   ├── globals.css
│   └── tokens.css
├── App.tsx
└── main.tsx
```

## Local

```bash
npm install
npm run build
npm run dev
```

## GitHub Pages

The repository is configured for the project URL:

`https://antosap.github.io/pryme-wellness-club/`

GitHub:
**Settings → Pages → Build and deployment → Source → GitHub Actions**

The workflow in `.github/workflows/deploy.yml` builds `dist/` and deploys it to Pages.

## Resale / white-label

All business content is centralised in `src/data/`. Replace the demo photography, contact details, Instagram URL and membership copy before delivering the site to a client.

### Clean repository upload

This package is intended to replace the repository contents completely. Do not upload the ZIP file itself into a subfolder: upload its contents to the repository root.
