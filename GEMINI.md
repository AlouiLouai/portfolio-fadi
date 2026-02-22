# Portfolio Fadi - Photography Portfolio

A high-end, responsive photography portfolio built with Next.js 15, mirroring the aesthetic of the provided design.

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS 4 (OKLCH colors, modern theme engine)
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Animations:** CSS transitions & Tailwind animate
- **Language:** TypeScript

## 📂 Project Structure

- `src/app/`: Core routing and global layout.
- `src/components/`: Reusable UI components.
  - `navbar.tsx`: Fixed navigation with glassmorphism.
  - `hero.tsx`: Impactful introduction section.
  - `work-section.tsx`: Project grid with metadata.
  - `about-section.tsx`: Multi-image collage and bio.
- `src/components/ui/`: shadcn/ui primitives.
- `src/lib/`: Utility functions.

## 🎨 Design Mandates

- **Aesthetic:** Minimalist, high-contrast dark mode (Pure Black #000000).
- **Images:** All images should default to `grayscale` and transition to color on hover for a sophisticated feel.
- **Typography:** Bold, tight-tracked headings for a premium editorial look.
- **Responsiveness:** Mobile-first approach; ensure the image collage and project grid stack elegantly.

## 🛠 Development

### Commands

```bash
npm run dev     # Start development server
npm run build   # Production build
npm run lint    # Run ESLint
```

### Adding Components

To add more shadcn components:
```bash
npx shadcn@latest add [component-name]
```

## 📝 Maintenance Notes

- **Next.js 15:** Uses the new `next.config.ts` format.
- **Tailwind 4:** Styles are primarily managed in `src/app/globals.css` using the new `@theme` API. Avoid legacy `tailwind.config.js` unless specific plugins require it.
- **Images:** Ensure any new image domains are added to `next.config.ts` remote patterns.
