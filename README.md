# Arnab Basak — Portfolio

Personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lenis.

```sh
npm ci
npm run build
npm run preview
```

The production build is written to `dist/`. The repository includes a Vercel configuration for deploying that directory. Add the assigned AscelStack subdomain to the hosting project and use the DNS records the host provides.

Project descriptions, tags, and links live in `src/portfolio.ts`. Project frames are illustrative interface previews rendered by the site. Add public demo links to the project data when available.
## Cloudflare Git deployment

In Cloudflare Workers & Pages, create a Worker by importing the GitHub repository.
Choose `main` as the production branch and leave the root directory at the repository root.
Set the build command to `npm run build` and the deploy command to `npx wrangler deploy`.
Use `arnab-basak-portfolio` as the Worker name to match `wrangler.jsonc`.
No environment variables are required.

For a Cloudflare Pages project, select `main`, use `npm run build`, and set
the build output directory to `dist`. If the build image uses an older Node.js
version, set `NODE_VERSION` to `24`.
