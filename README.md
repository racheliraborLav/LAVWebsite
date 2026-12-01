# LAV Systems website

The company website for **lavsystems.com**, built with [Next.js](https://nextjs.org) and TypeScript and
exported as plain static files, which are hosted on GitHub Pages.

## Working on the site

```bash
npm install
npm run dev     # local preview at http://localhost:3000
npm run build   # static export into out/
```

| What | Where |
| --- | --- |
| Home page words | `lib/landing.ts` |
| Home page layout and styles | `app/page.tsx`, `app/landing.module.css` |
| Inner pages | `app/<page>/page.tsx`, shared styles in `components/inner/inner.module.css` |
| Header and footer | `components/Header.tsx`, `components/Footer.tsx`, `components/chrome.module.css` |
| Images | `public/landing/` |

## Hosting on GitHub Pages

`npm run build` writes the whole site to `out/`, including:

- `CNAME`, containing `lavsystems.com`, so GitHub Pages serves the site on that domain;
- `.nojekyll`, so GitHub Pages serves the `_next/` folder as-is.

After the build, `scripts/flatten-prefetch.mjs` copies each page's prefetch file to the flat file name the
browser requests, which the static export does not write on its own. Without it, link prefetching returns 404.

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

### One-time setup

1. **Repository:** push this folder to a GitHub repository, with this folder as the repository root.
2. **Pages source:** in the repository, go to *Settings → Pages → Build and deployment* and set *Source* to
   **GitHub Actions**.
3. **Custom domain:** in *Settings → Pages → Custom domain*, enter `lavsystems.com` and save. After the DNS
   below is in place and the check passes, tick **Enforce HTTPS**.
4. **DNS for lavsystems.com**, at the domain's DNS provider:
   - four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - four `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`,
     `2606:50c0:8003::153`
   - a `CNAME` record for `www` pointing to `<github-user-or-org>.github.io`
5. **Verify the domain** (recommended): in the GitHub account or organisation settings, under *Pages*, add
   `lavsystems.com` as a verified domain, so no other GitHub account can claim it.

### Redirecting lavsystems.co.uk to lavsystems.com

GitHub Pages serves one custom domain per site, so it cannot redirect `lavsystems.co.uk` itself. Set the redirect
up where `lavsystems.co.uk` is registered or its DNS is hosted:

- **Registrar URL forwarding** (simplest, if offered): forward `lavsystems.co.uk` and `www.lavsystems.co.uk` to
  `https://lavsystems.com` as a **permanent (301)** redirect, keeping the path if the option exists.
- **Cloudflare** (if the domain's DNS is there): add a *Redirect Rule* sending all requests for
  `lavsystems.co.uk` and `www.lavsystems.co.uk` to `https://lavsystems.com` with status **301**, preserving
  the path and query string.

Check it afterwards: `https://lavsystems.co.uk/blog/` should land on `https://lavsystems.com/blog/`.

## Known gaps

- The Home page contact form and the two About page forms are not connected to anything yet.
- Placeholders from the design still to fill in: testimonial quotes 2 and 3, the three stats, the phone number,
  email and consultant photo on the Home page, the Technology write-ups and the third e-book summary.
- The privacy policy and terms of use pages do not exist yet; the footer links to them are placeholders.
