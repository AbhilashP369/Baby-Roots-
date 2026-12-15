# Baby Roots Website

Single-page marketing website for **Baby Roots**, a childcare and daycare centre in Kannur, Kerala (Talap, Kannur and Onden Paramp).

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion (`framer-motion`)
- Lucide React (`lucide-react`)

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Updating the gallery

1. **Where to put photos (`public/gallery/`)**
   - Save full-size photos in `public/gallery/` (for example `public/gallery/classroom-01.jpg`).
   - Also create smaller thumbnail versions around `600px` wide (for example `public/gallery/classroom-01-thumb.jpg`) so the masonry grid loads quickly on mobile connections. If no separate thumbnail exists yet, set `thumb` to the same path as `src`.
2. **How to add an entry in `src/config/gallery.ts`**
   - Open [`src/config/gallery.ts`](src/config/gallery.ts) and add or edit an object inside `GALLERY_ITEMS` with `id`, `src`, `thumb`, `alt`, `caption`, `category` (`'Trip' | 'Activity' | 'Programs' | 'Classroom'`), and `branch` (`'Talap' | 'Onden Paramp'`).
3. **How to hide the section with `showGallery: false`**
   - In [`src/config/gallery.ts`](src/config/gallery.ts), change `export const showGallery = true;` to `export const showGallery = false;` to hide both the Gallery section and the `"Gallery"` navigation link.

## Replacing Other Placeholders

All remaining contact details, branch details, and links are centralized in [`src/config/site.ts`](src/config/site.ts).

1. **Hero Image**
   - Drop your bright hero photo at `src/assets/hero-placeholder.jpg` (also supports `.webp`, `.png`, `.jpeg`). Until a file is added there, a warm soft-green-to-cream gradient fallback is displayed.
2. **WhatsApp Number** (`contact.whatsappNumber`, `contact.whatsappUrl`)
   - Replaces `https://wa.me/[PLACEHOLDER_NUMBER]` on the floating bottom-right WhatsApp button.
3. **Branches** (`branches` array for **Talap, Kannur** and **Onden Paramp**)
   - Update `address`, `phone`, `phoneHref`, `hours`, and `mapsUrl` (`[PLACEHOLDER Google Maps link]`) for each branch.
   - In development mode (`NODE_ENV !== 'production'`), branches with placeholder entries display an `"Update details"` badge.
4. **Admissions "What to bring" list** (`admissions.whatToBring`)
   - Replace the `[PLACEHOLDER: What to bring item ...]` entries with the exact items parents should bring.
5. **Logo & Favicon**
   - Logo is stored at `public/images/baby-roots-logo.png` and configured via `brand.logoImageUrl` in [`src/config/site.ts`](src/config/site.ts).
   - Favicon is at [`public/favicon.svg`](public/favicon.svg).
6. **Admissions Form Submission**
   - Update the `TODO` comment in [`src/components/Admissions.tsx`](src/components/Admissions.tsx) (`handleSubmit`) to connect the enquiry form to your email or form service.
