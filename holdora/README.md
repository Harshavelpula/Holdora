# HOLDORA website

React + TypeScript + Tailwind CSS + Framer Motion demonstration storefront for HOLDORA.

## Run it

Install Node.js LTS first, then from this folder:

```powershell
npm install
npm run dev
```

Build for production:

```powershell
npm run build
npm run preview
```

## Before launch: things to replace

| What | Where |
| --- | --- |
| Official logo (original artwork, transparent PNG) | `public/brand/holdora-logo.png` |
| Phone, email, WhatsApp, Instagram, site URL | `src/data/site.ts` |
| Products, prices, specs, colours, dimensions | `src/data/products.ts` |
| Product photos | set `image: '/products/<file>.jpg'` on a product in `src/data/products.ts` |
| Enquiry delivery (currently demo only) | `src/lib/enquiry.ts` |

Until the logo file exists, a typeset "HOLDORA" wordmark is shown as a temporary stand-in. The logo is never redrawn in code.

Product visuals are SVG concept representations and are labelled as such. Prices and specs are demonstration data. Materials are marked "To be confirmed by HOLDORA".

## Notes

- The intro animation plays once per browser session, can be skipped with the button, Esc, Enter or Space, and is shortened when reduced motion is set.
- The enquiry form validates input but does not send anything to an inbox.
- No payment, checkout, or shipping is implemented, by design.
