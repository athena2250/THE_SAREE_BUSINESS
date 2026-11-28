# THE SAREE BUSINESS

A mobile-first lookbook for the Evening and Telugu Bridal collections. The site uses Vinext and a private D1 database. Only the enquiry submission route writes to the database.

## Photography and captions

The photograph catalogue, alt text, captions, and collection copy are in `content/lookbook.ts`. Each photograph has a small and a large WebP file in `public/photos`. Replace both sizes together, keeping their names, or update the catalogue with a new stem and dimensions. The homepage hero uses a separate portrait crop on phones. Use the full photograph for the full-drape views. The collection entrances use editorial crops in `app/globals.css`.

All lookbook photographs are original, AI-generated concept images made with built-in ImageGen and captioned “Design study”. The golden-silk portrait uses a garnet blouse and an oxblood wall in warm sidelight. The Evening sequence follows ink-blue silk with copper concealed in the pleats, from a standing portrait to a step and a close-up of the weave. The Bridal studies show ivory silk with a pomegranate border, first in a morning portrait and then gathered against the bride’s hand.

Each collection opens with an original layered campaign poster. The Evening composition draws on reference 4 and the Telugu Bridal composition draws on reference 3. The room, HTML title and transparent model image are separate layers. The scroll sequence moves through the loom and the Original, Mangalagiri and Kanchipuram studies. Each study has four images in `front, side, back, detail` order. Replace these in `content/lookbook.ts`. The pinned viewer supports reverse scrolling, direct study and angle links, and a still-view toggle. Reduced-motion and script-free layouts show the images in document order. Their Mangalagiri and Kanchipuram portraits are concept studies. The Mangalagiri studies explore a plain cotton body with a worked border. The Kanchipuram studies draw on contrast borders and zari. [India Handloom Brand, Mangalagiri](https://indiahandloombrand.gov.in/pages/downloadFile/mangalgiri-saree.pdf) · [Kancheepuram District, Kancheevaram silks](https://kancheepuram.nic.in/about-district/gi-tag-product-kancheevaram-silks-and-sarees/)

## Run locally

From this directory, with Node 22.13 or later, install dependencies and build the app.

```sh
npm ci
npm run build
```

For a new local database, apply the initial migration once.

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_talented_mad_thinker.sql
```

Run `npm run local` and open [THE SAREE BUSINESS on localhost](http://the-saree-business.localhost:4397). The server listens on your computer's loopback interface. Keep it running while browsing. For development with live reload, use `npm run dev`.

## Enquiries

The collection pages carry the selection into `/enquiries`. Only email and collection are required. The optional note accepts Unicode, including Telugu. The optional checkbox records permission for collection updates.

`POST /api/enquiries` validates a request and waits for a D1 write before returning success. Retrying an identical submission uses the same request ID. The table stores the collection as `evening` or `bridal` and records consent in `collection_updates`. Records can be read by the database operator. The site exposes no visitor-facing list of submissions. Local QA records live in the ignored `.wrangler/state` directory. Sites provisions the hosted `DB` binding and applies the SQL migration when deploying.
