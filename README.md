# CartifyX

CartifyX is a storefront for developers shopping for technology stickers and a printable Medieval Dragon Month Planner. Shoppers can preview artwork, add products to a cart, change quantities and review a dollar total before requesting checkout.

**Project status** — The storefront runs independently. Browsing products and starting checkout require Stripe configuration. Keep development local until the [Next.js security advisory](https://nextjs.org/blog/CVE-2025-66478) and subsequent patches have been addressed.

## Architecture

Next.js 15.5.0 App Router serves JavaScript and JSX with React 19.1. The home server component requests products at runtime. Client components display larger images in a React portal and share an in-memory cart through React Context. The cart posts Stripe price IDs and quantities to a same-origin checkout endpoint and follows the returned URL.

Global CSS and FantaCSS style the pages. Google Fonts supplies Eczar and Grenze, and cdnjs serves Font Awesome. npm locks dependencies. Route handlers use the Stripe Node SDK to list active products and prices and to create card-payment Checkout sessions. No authentication, database, CI pipeline or deployment configuration is included.

## Project structure

~~~text
app/
  api/products/       Stripe catalog handler
  api/checkout/       Stripe Checkout session handler
  layout.js           Shared header, cart provider and footer
  page.js             Catalog request and product grouping
  cart/page.js        Quantities, totals and checkout request
  success/page.js     Purchase acknowledgment
  globals.css         Store styles
  fanta.css           FantaCSS
components/           Banner, products, cart indicator and preview portal
context/              ProductContext.jsx and cart operations
public/
  low_res/            Thumbnails and banner preview
  med_res/            Larger previews and banner
next.config.mjs       Turbopack configuration
eslint.config.mjs     Next.js Core Web Vitals rules
package-lock.json     npm dependency versions
~~~

## Getting started

Use Git, Node.js 22 and npm. From PowerShell run

~~~powershell
git clone https://github.com/ankit-kumar1908/CartifyX.git
cd CartifyX
npm ci
Copy-Item .env.example .env.local
npm run dev -- --hostname 127.0.0.1
~~~

Open [127.0.0.1:3000](http://127.0.0.1:3000). Use this same origin in .env.local. Without a test key the page displays an availability message. No database setup is needed.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| NEXT_PUBLIC_BASE_URL | Catalog and checkout | Public storefront origin for the server catalog request and Stripe return URLs. Never include credentials. |
| STRIPE_SECRET_KEY | Catalog and checkout | Server-only Stripe secret. Use a sandbox key locally. |

Set both values in .env.local and restart development. Configure active Stripe test products with default one-time USD prices. No key is needed to build. Checkout returns to /success or /cart on cancellation.

### API expectations

- GET /api/products returns an array with name, description, default_price and prices[0].unit_amount in cents. The view expects one product named “Medieval Dragon Month Planner” and at least one sticker. Sticker filenames drop the “ Sticker.png” suffix and replace spaces with underscores. Match the case of both JPEG directories.
- POST /api/checkout receives JSON such as {"lineItems":[{"price":"price_example","quantity":1}]} and should return a trusted checkout URL in the url field. The handler accepts positive integer quantities and forwards only price IDs and quantities to Stripe. Restrict IDs to the intended catalog before launch.

## Scripts and verification

| Command | Purpose |
| --- | --- |
| npm run dev | Start Turbopack development |
| npm run lint | Run ESLint |
| npm run build | Build with Turbopack |
| npm start | Serve the completed build |

There is no automated test suite. For a local smoke check, visit / and /cart without a Stripe key. With a test catalog, open a preview, add the same item twice, then change its quantity and compare the cart badge and total. Use only a sandbox checkout service for payment testing.

## Limitations

The catalog reads only the first page of active products and prices. Items without a matching default price on that page are skipped. Refreshing clears the cart. The /success route displays a thank-you message without verifying payment. Order fulfillment and persistence are outside this repository.

## License and attribution

No project license file is included. Confirm redistribution rights for the code and artwork before publishing. The storefront retains the 2025 Ankit copyright notice. The project was scaffolded with Create Next App and includes [FantaCSS](https://github.com/jamezmca/fantacss) v0.1.0. Third-party fonts, icons and logos remain subject to their respective terms.
