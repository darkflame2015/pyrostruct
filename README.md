# PyroStruct

A Next.js portfolio for Sagnik Datta. The public site is [pyrostruct.in](https://pyrostruct.in/).

## Development

Use Node.js 22. Install the locked dependencies with `npm ci`, then run `npm run dev`. The local development server uses the standard Next.js runtime.

## Production

```sh
npm ci
npm run lint
npm run build
npm run check:export
```

Publish the **contents of `out/`** on a static host with directory indexes. The older `pyrostruct_deploy.zip` in the repository predates this build process. Always create a new export for deployment.

- The home, about and services pages use native links, a disclosure menu and a dialog. After Next.js renders them, `scripts/static-pages.mjs` removes the hydration scripts from those three HTML files. If you add a React interaction to one of these routes, remove it from the static list and update the checks.
- Pricing and contact retain their client runtime. The export check verifies the five pages, internal links, search metadata and the static pages’ JavaScript budget.
- Serve the site over HTTPS. Enable compression for HTML, CSS, JS and SVG if available, and long-lived caching for hashed `/_next/static/` assets. Keep unversioned HTML and public files revalidatable.

## Server endpoints

A static export cannot run the POST handlers in `app/api/`. Keep a server or proxy for `/api/contact`, `/api/razorpay/create-order` and `/api/razorpay/verify` on the same origin. Configure SMTP and Razorpay secrets only on that server. Set the public `NEXT_PUBLIC_RAZORPAY_KEY_ID` at build time for checkout.

Outfit is self-hosted under the SIL Open Font License in `app/fonts/`.
