# Asset provenance & licence manifest

## Photography (`public/assets/images/`, WebP, q78)
All images are **original AI-generated** for this candidate (Gemini image model via the Emergent platform, generated 2026-12-17). They depict no real business, brand or customer. Before publication, confirm the generated-image usage terms satisfy your brand policy; replace with commissioned photography if preferred.

| File | Size | Used in | Alt text (summary) | Prompt summary |
|---|---|---|---|---|
| hero-guest.webp | 848×1264 | Home hero (arch crop, parallax), guest-ordering, products index | Guest browsing a menu on her phone | Contemporary Indian restaurant, golden light, guest with smartphone, wine banquette |
| kitchen.webp | 1264×848 | Ops section, service-operations, printing, About, mega menu | Chef plating at the pass | Professional kitchen pass, warm task light |
| cafe.webp | 1264×848 | Guest section, cafés, storefronts, resources | Barista handing a takeaway coffee | Bright café/bakery counter, morning light |
| hotel.webp | 1264×848 | Hotels page, mega menu | Room-service tray on a linen bed | Calm hotel room, brass details |
| cloudkitchen.webp | 1264×848 | Cloud kitchens, takeaway | Packing station with kraft bags | Clean cloud kitchen packing |
| qsr.webp | 1264×848 | QSR, multi-outlet, solutions hero | Food court counter passing a tray | Modern food court counter |
| owner.webp | 1264×848 | Merchant ops, insights, getting started, trust | Owner reviewing a laptop | Owner before service, empty dining room |
| service.webp | 1264×848 | Billing, restaurants, About | Waiter serving dishes | Candlelit table service |

Aspect-ratio system: arch portrait 4:5 (hero, solution index), 4:3 / 16:9 editorial, 21:9 panoramic (stacked heroes, 4:3 on phones). All use `object-fit: cover` in fixed frames.

## Brand
- **Temporary** wordmark + mark: `src/components/Logo.tsx` and favicon `src/app/icon.svg`. Not the approved OderNow logo. Drop approved SVG/PNG files into `public/assets/brand/` and swap `Wordmark`/`Mark` and `icon.svg`.

## Fonts
- Plus Jakarta Sans (variable, roman + italic), `@fontsource-variable/plus-jakarta-sans` 5.3.1, SIL Open Font License 1.1, self-hosted in the build output.

## Icons
- Original inline SVG icon set in `src/components/Icon.tsx` (1.5px stroke, 24px grid). No third-party icon library.

## Dependencies (runtime)
| Package | Version | Licence | Purpose |
|---|---|---|---|
| next | 15.5.4 | MIT | Framework / static export |
| react, react-dom | 19.1.1 | MIT | UI |
| framer-motion | 15.0.3 | MIT | Reveals, hero tilt/parallax, ticket transitions |
| lenis | 1.3.11 | MIT | Smooth scroll (off under reduced motion) |
| @fontsource-variable/plus-jakarta-sans | 5.3.1 | OFL-1.1 (font), MIT (package) | Self-hosted font |

No analytics, trackers, remote scripts or third-party form services.
