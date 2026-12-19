# F2Y Spices website

Bulk supply website for F2Y Spices (red chilli, turmeric, coriander, lahsun chutney). Built with Angular 21 and prerendered to static HTML.

```bash
npm install
npm start        # dev server: http://localhost:4200
npm run build    # output: dist/f2y-spices/browser
```

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, FSSAI number | `src/app/core/site.ts` |
| Products, forms, packing, photos | `src/app/core/products.ts` |
| Page URLs, titles, SEO descriptions | `src/app/app.routes.ts` |
| Colours, buttons, shared styles | `src/styles.css` |
| Each section | its own folder in `src/app/sections/` |

Photos are in `public/images` as `<name>-800.webp` and `<name>-1600.webp`, and are shown with `<app-photo name="..." />`.
