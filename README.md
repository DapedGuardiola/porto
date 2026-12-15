# Portfolio — Muhammad Satria Rahmad David

Static React portfolio built with Vite and Tailwind CSS v4.

## Stack

- React 18 (JavaScript) + Vite 5
- Tailwind CSS v4 via `@tailwindcss/vite` (no UI/icon library, no runtime CSS framework)
- Fonts: Playfair Display SC (display) + Poppins (body), loaded from Google Fonts

## Structure

```text
portofolio/
  assets/                 # source assets (Figma) — see assets/README.md
    images/
    icons/
  src/
    assets.js             # imports the files from ../assets
    data.js               # CV + project content extracted from Figma
    index.css             # theme tokens (colors from the Figma "Cover" frame)
    App.jsx
    components/
      Navbar, Hero, Services, About, Skills, Journey, Portfolio, Contact, Footer
      Icons.jsx, useReveal.js
```

## Commands

```bash
cd portofolio
npm install
npm run dev      # local dev server
npm run build    # static output in dist/
npm run preview  # preview the production build
```

## Design reference

- **Layout / items / positioning**: Figma frame `Thumbnail` (`4:8`, the flattened
  `project 1` reference page).
- **Colour theme**: Figma frame `Cover` (`4:12`) — ink `#17191E`, wine `#653030`,
  mist `#A9A9A9`, slate `#666`, white text. A lighter wine (`#A75C5C`) is used for
  large display text so it stays legible on the dark background.
- **Content**: CV frame `2:8` and project slides `1:7` (Student Clearance),
  `1:36` (Agrow), `1:86` (AKRESA).

No Figma URLs are used at runtime; every image is a local file imported from
`portofolio/assets`.

## Notes

- Agrow and AKRESA cards currently render a typographic placeholder because their
  slide images could not be downloaded (Figma MCP rate limit). Drop the files into
  `assets/images/`, import them in `src/assets.js`, and register them in the
  `covers` / `galleries` maps in `src/components/Portfolio.jsx`.
- The contact form composes an email in the visitor's mail client (`mailto:`), so
  the site stays fully static.
