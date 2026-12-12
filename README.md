# Success Digitals — Website

A responsive Next.js App Router website for Success Digitals, designed as a digital business authority platform rather than a lead-generation funnel. It uses TypeScript content modules, MDX articles, static route generation and locally stored original SVG artwork. There is no database, CMS, admin dashboard or browser storage.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal. Create a production build with `npm run build`; run it locally with `npm start`.

## Content editing (no React changes needed)

Editable structured content lives in `src/content/`. Each file begins with comments that explain its fields and how to add, change or remove an entry.

- `homepage.ts`: homepage editorial copy and approach steps.
- `capabilities.ts`: five capability pillars, service descriptions and connected links. It powers the homepage, overview and individual capability pages.
- `services.ts`: re-exports the central capability content as the service directory.
- `team.ts`: verified people profiles. Keep empty until genuine, approved team details and real photos are provided.
- `projects.ts`: concept and future portfolio entries. Current samples are always labelled illustrative.
- `testimonials.ts`: approved testimonials only; currently intentionally empty.
- `navigation.ts`: header and footer destinations.
- `site-settings.ts`: site URL, public email and approved social links. Replace the domain before launch and only add official contact channels.

### Adding a team member

Open `src/content/team.ts`, copy the documented example into the `team` array and replace it with verified details. Add a genuine, consented portrait to `public/images/team/` and use its path, such as `/images/team/name.webp`. Save and run a build. The directory and homepage automatically use the updated array. Do not use synthetic portraits as actual employees.

### Adding a capability service

Open `src/content/capabilities.ts` and add an object with `name` and `description` in the appropriate pillar's `services` array. The capability page reads the array directly. Preserve property names and valid TypeScript syntax.

### Adding a portfolio project

Add an entry to `src/content/projects.ts`. Required properties are `slug`, `title`, `category`, `summary`, `services`, `visual`, `concept` and `detail`. Put artwork in `public/images/work/`. Set `concept: true` for illustrative work and retain the clear concept label until real client work and permissions are verified. Never enter fabricated client results.

## Publishing Insights (MDX)

Articles are `.mdx` files in `src/posts/`. `src/posts/index.ts` discovers files automatically for the listing, article routes and sitemap. Copy a starter article, change its kebab-case filename and frontmatter, then write the body in Markdown/MDX. Required frontmatter: `title`, `description`, `category`, `date` (`YYYY-MM-DD`). Optional: `author`, `readingTime`, `thumbnail`, `featured`. Keep the date factual and research/statistic claims supported. Article images should be placed in `public/images/insights/` and referenced by a local root path.

After adding an article, `npm run build` confirms its route will generate. Remove the `.mdx` file to unpublish it.

## Visual assets and logo

- `public/logo.svg` is the wordmark.
- `public/favicon.svg` is the compact icon.
- `public/images/` contains original editable SVG artwork; project samples live under `public/images/work/`.

Use optimized WebP/AVIF for photographic assets, descriptive filenames and meaningful alt text. Team imagery must be genuine and authorized. Keep project labels honest.

## Deployment to GitHub and Vercel

1. Create a GitHub repository and upload/commit this project (do not commit `node_modules` or `.next`).
2. In Vercel, import the repository and keep the detected Next.js build settings (`npm run build`). No database or environment secrets are required.
3. Set the correct production domain in `src/content/site-settings.ts` before launch so canonical metadata and sitemap URLs are accurate.
4. Deploy. Vercel builds the site on each push to the connected production branch.
5. Add the custom domain through Vercel's project settings and complete the DNS steps Vercel displays.

Before launch, confirm the public email/social URLs, legal/privacy requirements and production domain. No fake email, phone number, office location, employee profile, client testimonial or performance claim is included.

## Research informing the communication direction

Competitor review was conducted on official agency websites: Unified (`unified.co`), Eastside Co (`eastsideco.com`), Charle (`charleagency.com`), Bring Digital (`bringdigital.co.uk`), Williams Commerce (`williams-commerce.com`) and 1Digital (`1digitalagency.com`). Useful communication patterns included clear capability groupings, expertise made navigable, work presented with context and educational material connected to services. This project uses those general principles without reproducing competitor copy, claims, visual identity or project stories. Note: the currently indexed Williams Commerce domain content fetched during research presented unrelated aviation copy, so it was not used as a model.

## Stack and routes

Next.js App Router, React, TypeScript, Tailwind CSS v4 integration, Lucide icons, Framer Motion dependency available for future purposeful motion, and `next-mdx-remote` for server-rendered MDX. Routes include home, about, capabilities, each capability pillar, people, work, insights, each article, and contact. `sitemap.ts` and `robots.ts` are generated from content. The default deployment target is Vercel.
