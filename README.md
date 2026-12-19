# Namami Medical Agency

Next.js (JavaScript) website for **Namami Medical Agency**, Palwal — pharmaceutical distributor.

## Stack

- Next.js 14 (App Router)
- React 18
- Plain JavaScript (no TypeScript)
- Optimized WebP product images
- SEO: metadata, JSON-LD, sitemap, robots

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Adding products (code only)

1. Add optimized `.webp` files under `public/products/<folder>/`
2. Append an entry in `data/products.js` with `id`, `name`, `category`, `composition`, `image`, `thumb`

## Item catalogue

`data/item-catalog.json` powers the searchable Item List page (`/catalog`).  
Rebuild it from `NAMAMI ITEM LIST.XLS` with a small Python parse script when the sheet updates.

## Business details

- GSTIN: `06DCEPG4025G2Z0`
- Phone / WhatsApp: `+91 870 843 8281`
- Email: `namamimedical2021@gmail.com`
