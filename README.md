# Stratos Air Pro X2 – product detail page

Plain HTML5 / CSS3 / vanilla JS, no build step and no dependencies.
Open `index.html` in a browser (works straight from disk).

## Files
- `index.html` – markup, SEO meta tags, JSON-LD (Product + BreadcrumbList)
- `styles.css` – mobile-first styles, z-index scale in `:root`
- `script.js` – gallery, color name, quantity, add to cart, wishlist, tabs, size guide modal

## A few decisions
- **Color and size are native radio buttons** (`fieldset` + `legend`). One choice per group,
  keyboard arrows and the disabled state for 38 / 43 come from the browser. JS only updates the color name.
- **Active states are styled from ARIA attributes** (`aria-current`, `aria-selected`, `aria-pressed`),
  so what you see and what a screen reader announces can't get out of sync.
- **Modal**: custom `role="dialog"` instead of `<dialog>`, so the layering is explicit:
  backdrop `z-index: 100`, dialog `110`, sticky header `10`. While it's open the rest of the page is `inert`,
  focus goes to the close button, Tab stays inside, and focus returns to "Size guide" on close
  (close button / Esc / backdrop click).
- **Tabs** follow the WAI-ARIA tabs pattern (arrow keys, Home / End, roving tabindex).
  On narrow screens they become a 2×2 grid instead of scrolling sideways.
- **Quantity** is limited to 1…4 (stock). Typed values like 0, 99 or empty are corrected on blur.

## Images
Photos are from Unsplash (free licence), loaded by URL with `srcset` for smaller files on phones.
They are stock photos, so they show different shoes – in a real project they'd be the product's own shots.
