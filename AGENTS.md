# Nirmal Adhikari Portfolio - Agent Guide

## Project Overview

This is a personal portfolio website for Nirmal Adhikari, a researcher, educator, and technology leader focused on resilient systems, immersive computing, and human-centered design. The site is a React single-page app with a quiet, text-first design: an academic homepage, not a product landing page.

**Live Site**: https://nirmalad.com.np

## Technology Stack

### Core Framework & Build
- **React 18** - UI library with TypeScript
- **Vite 5** - Build tool and dev server
- **TypeScript 5** - Type-safe JavaScript

### Styling & UI
- **Nirmal Design System** (Ichimatsu theme) - components, tokens and icons, vendored in `vendor/`
  and installed as `@nirmal/design-system-react` and `@nirmal/design-system-core`
- **Tailwind CSS 3** - layout utilities only, through the design system's Ichimatsu preset

### Routing
- **React Router DOM v6** - Client-side routing

### Deployment
- **Cloudflare Pages** - Hosting platform
- **Wrangler** - CLI tool for Cloudflare deployment

## Project Structure

```
.
├── index.html                 # HTML entry point
├── package.json               # Dependencies and scripts
├── vite.config.ts             # Vite configuration
├── tailwind.config.js         # Tailwind CSS theme configuration
├── postcss.config.js          # PostCSS configuration
├── tsconfig.json              # TypeScript project references
├── tsconfig.app.json          # TypeScript app configuration
├── tsconfig.node.json         # TypeScript node configuration
├── wrangler.toml              # Cloudflare Pages deployment config
├── vendor/                    # Copied from the design system repo by sync-design-system.mjs
├── scripts/
│   ├── generate-sitemap.js    # Builds sitemap.xml for SEO
│   └── sync-design-system.mjs # Copies the design system build into vendor/, src/styles, public/nds
├── public/
│   ├── _redirects             # Cloudflare redirects config
│   ├── robots.txt             # SEO robots file
│   ├── sitemap.xml            # Generated sitemap
│   └── Nirmal_Adhikari_CV.pdf # Downloadable CV
├── src/
│   ├── main.tsx               # React application entry
│   ├── App.tsx                # Root component with routing
│   ├── index.css              # Site-only layout styles on top of the design system
│   ├── styles/                # Tailwind base, design system tokens, components and theme CSS
│   ├── vite-env.d.ts          # Vite type declarations
│   ├── data/
│   │   ├── links.ts           # Press, reports, repos and YouTube videos per project topic
│   │   ├── media.ts           # Real photos/project images with licence credits
│   │   ├── projects.ts        # Key Projects data; stats can cite a link id
│   │   ├── publications.ts    # Publications (Crossref-checked) + APA/BibTeX helpers
│   │   └── teaching.ts        # Institutions (AUAF, Dalhousie, UoPeople, ICMS) and courses
│   ├── lib/
│   │   └── utils.ts           # Utility functions (cn helper for Tailwind)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Layout.tsx     # Page layout wrapper
│   │   │   ├── Navbar.tsx     # Navigation component
│   │   │   └── Footer.tsx     # Footer component
│   │   ├── ds/                # Link, ButtonLink, Anchor: design system links that use the SPA router
│   │   ├── ui/                # Page.tsx layout wrappers, AnchoredPhoto, CommandPalette
│   │   └── media/             # Lightbox, PhotoGallery, VideoShelf, LiteYouTube, RelatedLinks
│   ├── pages/
│   │   ├── Home.tsx           # Landing page
│   │   ├── Academic.tsx       # Academic background page
│   │   ├── Publications.tsx   # Publications listing
│   │   ├── KeyProjects.tsx    # Featured projects
│   │   ├── OpenSource.tsx     # Open source contributions
│   │   ├── Research.tsx       # Research overview
│   │   ├── ResearchDetail.tsx # Case studies (/research/:id) with photos, video, press & links
│   │   ├── Blog.tsx           # Articles on LinkedIn/Medium
│   │   ├── Recognition.tsx    # Awards and recognition
│   │   ├── Contact.tsx        # Contact page
│   │   └── CV.tsx             # CV/Resume page
│   └── assets/                # Static assets (SVG illustrations)
└── docs/
    └── PLAN.md                # Development planning documents
```

## Build Commands

```bash
# Development server
npm run dev

# Production build (includes sitemap generation)
npm run build

# Generate sitemap only
npm run generate-sitemap

# Preview production build locally
npm run preview

# Run ESLint
npm run lint

# Deploy to Cloudflare Pages
npm run deploy
```

## Code Style Guidelines

### TypeScript Conventions
- Use strict TypeScript settings (`strict: true` in tsconfig)
- Prefer explicit return types for component functions
- Use interface for object shapes, type for unions
- Path alias `@/` maps to `./src/` for clean imports

### Component Structure
- Functional components with default exports
- Props interfaces defined inline or at top of file
- Use `React.FC` pattern implicitly (no explicit typing needed)

### Design system
The site is built on the Nirmal Design System with the Ichimatsu theme (`data-theme="ichimatsu"`,
light and dark). Use its components and tokens; don't add colours, fonts or one-off widgets here.

- Components come from `@nirmal/design-system-react`: NavBar, Sheet, SkipLink, SiteFooter, PageHeader,
  PageSection, EntryList/Entry, DescriptionList, StepList/Step, Figure, Gallery, VideoEmbed, Lightbox,
  CommandPalette, CodeBlock, Kbd, Card, List/ListItem, Accordion, Breadcrumbs, Badge, Button, Link,
  TextField, Select, Checkbox, SegmentedControl, EmptyState, Skeleton, Icon, AnchorLabel.
- Thin wrappers in `src/components/ui/Page.tsx` (`PageHeader`, `Section`, `Rows`, `Row`, `Facts`,
  `Award`) and `src/components/ds/links.tsx` (`Link`, `ButtonLink`, `Anchor`) add router navigation
  and the opens-in-a-new-tab note for external links. Build new pages from these.
- Colours, type and spacing are the design system's `--nds-*` tokens and `.nds-*` type classes
  (`nds-h3`, `nds-body`, `nds-caption`...). Tailwind is for layout (grid, flex, gap, margins).
- A page element the design system lacks gets added to the design system first (all four themes,
  React, Vue and Angular, docs, contrast checks), then synced with
  `node scripts/sync-design-system.mjs <path-to-NirmalDesignSystem>`.
- Site-only CSS in `src/index.css` is layout glue (`site-*` classes) that uses tokens only.
- Motion: one moment only, the anchored label drawn on the home photo (`AnchoredPhoto`).
  `prefers-reduced-motion` turns it off. Don't add entrance animations, count-ups, parallax,
  tilt, marquees or blobs.
- Sentence case everywhere. Avoid middot-joined meta strings, arrows appended to link text,
  self-rated skill bars and slogans.

### Writing on the site
- Plain first person, short sentences, the specific fact over the impressive word.
- Use "2023 to now" rather than "2023 – Present".
- Never add a claim about Nirmal that a source in `src/data` or a linked page doesn't support.

## Testing Instructions

Run `node --test tests/*.test.mjs` (checks the open-source project catalogue). Everything else is manual:

1. **Development Testing**:
   ```bash
   npm run dev
   # Check http://localhost:5173
   ```

2. **Build Verification**:
   ```bash
   npm run build
   # Verify dist/ folder is created without errors
   ```

3. **Linting**:
   ```bash
   npm run lint
   # Ensure no ESLint errors
   ```

## Deployment Process

### Option 1: Automatic (GitHub + Cloudflare Pages) - Recommended
1. Push code to GitHub repository
2. Connect repository in Cloudflare Dashboard (Workers & Pages)
3. Build settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Build Output Directory: `dist`

### Option 2: Manual Deployment
```bash
npm run deploy
```
This runs `npm run build` then uses Wrangler CLI to deploy the `dist` folder.

### Configuration Files
- `wrangler.toml` - Cloudflare project configuration
- `public/_redirects` - SPA routing handling (all routes → index.html)
- `public/sitemap.xml` - Auto-generated SEO sitemap

## Key Dependencies Notes

- The design system packages are `file:` dependencies on `vendor/`; run the sync script and
  `npm install` after updating the design system

## Security Considerations

- No environment variables or secrets in client-side code
- All external links use `target="_blank"` with `rel="noopener noreferrer"`
- No user input forms with sensitive data (contact page is static)
- Sitemap generation is done at build time, not runtime

## Common Tasks

### Adding a New Page
1. Create component in `src/pages/NewPage.tsx`
2. Add a route in `src/App.tsx` wrapped in `Page`, and a title in the `titles` map
3. Add nav item in `src/components/layout/Navbar.tsx`
4. Update sitemap in `scripts/generate-sitemap.js`
5. Run `npm run generate-sitemap`

### Adding a New Component
1. Create in appropriate `src/components/` subdirectory
2. Use `cn()` utility from `@/lib/utils` for conditional class merging
3. Use design system components and the wrappers in `components/ui/Page.tsx`

### Modifying Styles
1. Global styles go in `src/index.css`
2. Colours and type come from design system tokens, not `tailwind.config.js`
3. Prefer design system components, then Tailwind layout utilities, then a `site-*` class

### Adding Press Links, Videos and Photos
There is no separate press page: links live next to the project they describe.
1. Add a link to `src/data/links.ts` (URL, date, short summary, key points) and tag its `topics`
2. For a YouTube video set `videoId` and save its poster as `public/images/yt-<id>.webp`
   (+ `-thumb.webp`); `VideoShelf`/`LiteYouTube` only contact YouTube when played
3. Reference link ids from a project's `coverage` (or a stat's `source`), or rely on the
   topic so the case study's "Press & links" section picks it up
4. Photos go in `src/data/media.ts` with a credit (author, licence, source page); save
   `public/images/<id>.webp` (max 1600px) and `<id>-thumb.webp` (720px). Use only images
   you own, public-domain/CC images (credit them), or project repo images under their licence
5. Don't cite a figure the source doesn't state; leave the stat without a source instead

### Interactive Building Blocks
- `LightboxProvider` / `useLightbox()` + `photoToItem()`: the design system Lightbox with credits
- `PhotoGallery`, `VideoShelf`, `RelatedLinks` (pills or list): media UI in `components/media`
- `CommandPalette`: the design system CommandPalette on Ctrl/Cmd+K or `/`; indexes pages, projects, courses, papers, links
- Pages are lazy-loaded in `App.tsx` behind `RouteErrorBoundary` (reloads once if a chunk is
  missing after a redeploy)
- Anything `position: fixed` inside a page (modals) should render through `createPortal`

## Development Notes

- See "Design system" above; the site moved to the Ichimatsu design system in December 2026
- All pages have scroll-to-top behavior on route change
- Mobile-first responsive design with Tailwind breakpoints
