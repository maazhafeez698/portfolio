# Developer Portfolio Starter

A responsive, accessible developer portfolio built with Next.js. Personal content and feature settings live in typed data files, so you can adapt the starter without rewriting its components.

**Features:** dark and light themes, responsive section navigation, project detail dialogs, resume preview, certificate viewer, learning timeline, profile-photo tab icon, generated social-sharing image, and keyboard, touch, and reduced-motion support.

## Technology

| Area | Technology |
| --- | --- |
| Framework | Next.js App Router, React, TypeScript |
| Styling | Tailwind CSS 4 for reset and tokens, plus `src/styles/globals.css` and a certificate viewer CSS module |
| Fonts | Newsreader, Source Sans 3, and Geist Mono via `next/font` |
| Content | Typed TypeScript data in `src/content/` |
| Icons | Devicon and Simple Icons |
| Hosting | Vercel (or another platform that supports Next.js) |

No database, authentication service, analytics, or environment variables are required by the starter.

## Run locally

Requirements: Node.js 20.9 or newer (the included `.nvmrc` pins Node 22) and pnpm.

```bash
git clone https://github.com/maazhafeez698/portfolio.git
cd portfolio
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Available project scripts:

```bash
pnpm lint       # ESLint
pnpm typecheck  # TypeScript
pnpm check      # lint and typecheck
pnpm build      # production build
pnpm start      # serve the production build
```

## Make it yours

Start with `src/content/site.ts` for your name, role, biography, location, timezone, site URL, contact details, resume, avatar, and banner. These values also supply page metadata, structured data, the sitemap, and the generated social-sharing image. Then replace the example projects, social accounts, skills, certificates, education, learning timeline, interests, collaboration notes, and writing with your own. Remove sections or entries that do not apply.

| To change | Edit |
| --- | --- |
| Name, role, intro, domain, contact, resume, avatar, banner, footer | `src/content/site.ts` |
| Social links | `src/content/social-links.ts` (email and resume links are added automatically) |
| Projects and project links | `src/content/projects.ts` |
| Skills and technologies | `src/content/toolbox.ts`; custom logo rendering is in `src/components/sections/tool-logo.tsx` |
| Certificates | `src/content/certificates.ts` |
| Education | `src/content/education.ts` |
| Learning timeline | `src/content/learning.ts` |
| Interests | `src/content/interests.ts` |
| Writing | `src/content/writing.ts` |
| Collaboration cards | `src/content/collaborate.ts` |
| Button and accessible text | `src/content/labels.ts` |
| Feature switches | `src/config/features.ts` |
| Page sections and navigation order | `src/config/sections.tsx` |
| Colors and theme switch | CSS variables near the top of `src/styles/globals.css` |
| Fonts | `src/lib/fonts.ts` |

### Personal images and documents

- Replace `public/images/maaz.webp` with your square portrait and update `site.avatar` in `src/content/site.ts` (path, alt text, and dimensions).
- Replace `public/images/banner.webp` and set `site.banner` to its public path to show a cover. Keep it `null` to use the built-in gradient and waves.
- Replace `public/favicon-gray.png` and `public/favicon-color.png` with matching 32 × 32 grayscale and color portraits. The tab icon switches to color while the page is visible.
- Replace `public/resume.pdf` and update `site.resume` in `src/content/site.ts`. Set `site.resume` to `null` to hide the resume control.
- Replace project screenshots under `public/projects/` and certificate previews/documents under `public/credentials/`; update the matching paths and descriptions in the content files.

Only use photographs, screenshots, certificates, and other materials that you own or are allowed to publish. Remove the existing owner's personal information and files from your copy before deploying it.

### Add or update content

**Social links.** Add an entry to `src/content/social-links.ts`, for example:

```ts
{ id: "youtube", label: "YouTube", handle: "@you", href: "https://youtube.com/@you", color: "#ff0033" }
```

Built-in icon ids are `github`, `linkedin`, `x`, `hashnode`, `youtube`, `instagram`, `discord`, `medium`, `patreon`, and `website`. Unknown ids use a globe; set `icon` to choose another built-in icon. The `label` and `handle` also provide accessible names and tooltips.

**Skills.** Add a `t("Rust", "#dea584", d("devicon-rust-plain"))` item in `src/content/toolbox.ts`. The `DeviconClass` union in that file lists supported Devicon classes. For Simple Icons, add the icon to `SimpleToolIcon` and `simpleIcons` in `src/content/toolbox.ts` and `src/components/sections/tool-logo.tsx`; use a generic icon for concepts without a brand mark.

**Projects.** Add a screenshot under `public/projects/` and an entry to `src/content/projects.ts`. Set `pinned: true` to feature it. A link without an `href` displays as unavailable. Set `upcomingProject` to `null` to remove the placeholder card.

**Certificates.** Add a preview image and optional original PDF under `public/credentials/`, then add an entry to `src/content/certificates.ts`:

```ts
{
  id: "my-certificate",
  title: "Certificate name",
  detail: "Issuer · Date · Duration",
  preview: {
    src: "/credentials/my-certificate.webp",
    alt: "Describe the certificate",
    width: 1600,
    height: 1177,
  },
  file: "/credentials/my-certificate.pdf", // optional original
  links: [{ label: "Verify credential", href: "https://example.com/verify" }],
}
```

With a `preview`, the button opens the interactive viewer. Without one, it opens `file`. Landscape previews around 1600 px wide work well.

**Sections.** Create a component in `src/components/sections/`, then register it in `src/config/sections.tsx`:

```tsx
{ id: "talks", nav: "Talks", title: "Talks", subtitle: "Where I've spoken.", enabled: true, component: TalksSection },
```

Registered sections automatically appear in the page navigation.

## Deploy

For Vercel, push the repository to GitHub and import it in Vercel. The project uses the standard Next.js build and requires no environment variables. Add your domain in Vercel, follow its displayed DNS instructions, and set `site.url` in `src/content/site.ts` to the final HTTPS URL. This URL is used for canonical metadata, the sitemap, and structured data.

## Accessibility

The interface includes semantic landmarks, one page-level `h1`, a skip link, visible focus styles, native dialog behavior, and `prefers-reduced-motion` support. Check the deployed site with a screen reader and Lighthouse before sharing accessibility claims or scores.

## License and third-party assets

The template code is available under the [MIT License](https://github.com/maazhafeez698/portfolio/LICENSE). You may use, modify, and redistribute it, including commercially, provided you preserve the required copyright and license notice.

The Devicon and Simple Icons packages keep their own license terms: [Devicon license](https://github.com/devicons/devicon/blob/master/LICENSE) and [Simple Icons license](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md). Their icons are included as package dependencies; the packages' license files are available in `node_modules/devicon/LICENSE` and `node_modules/simple-icons/LICENSE.md` after installation.

The MIT license for the template does not grant rights to personal photos, project screenshots, certificates, or third-party logos and other brand assets. Replace the example personal content, and check each asset's permissions and attribution requirements before publishing your portfolio.
