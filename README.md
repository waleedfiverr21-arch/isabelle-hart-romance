# Isabelle Hart — Romance Author Portfolio

A complete, original romance-author website made for the Chapterform portfolio. This project has its own rose, burgundy and powder-blue identity; Cormorant Garamond, DM Sans and Caveat typography; original illustrated covers; and a distinct animation system.

## Start locally

Requires Node.js 22+ and npm (the included Supabase SDK requires Node.js 22 or newer).

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Check and build

```sh
npm test
npm run build
npm run typecheck
```

The production website is exported to `out/`. That folder can be hosted on a static host. No Node.js server is needed in production.

## Included pages and features

- Home with all six books, author introduction and reader-club signup.
- Books catalogue with series filters, text search and saved-book filtering.
- Six separate book pages with descriptions, tropes, original excerpts and related books.
- Reading-order page with two complete three-book series.
- About, Love Letters, Contact and Privacy pages, plus a custom not-found page.
- Two-question book-matching quiz covering all six books.
- A reading list saved in the visitor's browser.
- Native accessible dialogs, keyboard navigation and reduced-motion support.
- Original downloadable text excerpts for every book.
- Gently floating book covers, cover hover effects, scroll reveals and a moving romance-trope ribbon.

## Exactly six books

**Harborlight:** Where We Begin; The Summer Between Us; Every Little Promise.

**City Hearts:** Meet Me After Midnight; The Art of Almost; Love, By the Book.

Isabelle Hart, her biography and all six books are fictional. Artwork, descriptions and excerpts were created for this portfolio concept. There are no real sales, reviews, awards or retailer checkout links.

## Forms and optional Supabase

The site runs without a database. In demo mode, signup and contact forms save data only in the visitor's browser and explicitly say so. They do not send email. Saved books also stay in the visitor's browser. The Privacy page can clear the demo data.

To store real signup interest and messages in Supabase:

1. Create your own Supabase project.
2. Run `supabase/schema.sql` in its SQL editor.
3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` using that project's public URL and anonymous key. Do not use a service-role key in browser code.
5. Restart the development server, or rebuild the static export with those environment variables present.

The schema allows public inserts with validation and consent checks and does not grant public read access to submissions. Review records using the project owner's Supabase dashboard. The integration records submissions; connect your email platform separately for newsletters, double opt-in or delivery automation. Update the fictional content and privacy note before launching a real author's website.

## Make it your own

- `data/books.json`: all six books, series, descriptions, tropes, quiz matching and opening excerpts.
- `app/page.tsx`: home-page content and composition.
- `app/globals.css`: the full visual identity, responsive layouts and animations.
- `components/reader-context.tsx`: reading list, book quiz and sample reader.
- `components/forms.tsx`: newsletter and contact forms.
- `lib/submissions.ts`: local-demo and optional Supabase submission adapter.
- `public/images/`: all six cover images and the fictional author's portrait.
- `public/samples/`: downloadable excerpts.
- `app/layout.tsx`: metadata and fonts. Replace `metadataBase` with your own domain before deploying elsewhere.

## Assets

All seven images were created with the built-in image generation tool; their prompts are in `ASSET_PROMPTS.md`. Web-optimized image files are included. The three fonts are installed from their Fontsource packages, with font licenses included in `public/fonts/`.

The tiny flower, heart and envelope graphics are native SVG components. No external tracking or advertising scripts are included.
