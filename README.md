# Developer portfolio starter

A fast, accessible, open-source portfolio starter built with Next.js. Personal content and feature switches are kept separate from reusable components, so you can make it your own without rewriting the UI.

**Highlights:** dark and light themes, responsive section navigation, an interactive 3D certificate tilt viewer, resume preview, project detail dialogs, a scroll-linked learning timeline, profile-photo browser icon, generated social-sharing image, and keyboard-, touch-, and reduced-motion-friendly interactions.

## Stack

| Area      | Choice                                                                                                                                                         |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework | Next.js (App Router), React, TypeScript (strict)                                                                                                               |
| Styling   | Tailwind CSS 4 for the reset and tokens, plus a single hand-written stylesheet (`src/styles/globals.css`); the certificate viewer uses a co-located CSS module |
| Fonts     | `next/font` (Newsreader, Source Sans 3, Geist Mono), configured in `src/lib/fonts.ts`                                                                          |
| Content   | Typed TypeScript in `src/content/`                                                                                                                             |
| Hosting   | Vercel                                                                                                                                                         |

No database, authentication, analytics or environment variables are needed.

## Quick start

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm check      # lint + type-check
pnpm build
```

Requires Node.js 20.9 or newer (`.nvmrc` pins 22).

## Make it yours

Before deploying a copy, replace the current owner's name, biography, contact details, domain, social accounts, resume, project links, certificates, education, and writing with your own. The site uses these values for visible content, metadata, structured data, the sitemap, and contact links. Start with `src/content/site.ts`, then update the other files listed below. Remove any sections or sample entries that do not apply to you.

Most changes are one edit in one file.

| I want to…                                                       | Edit                                                                         |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Change name, role, intro, domain, footer, resume, or contact      | `src/content/site.ts`                                                        |
| Change the short CTA below the intro                             | `site.intro.cta` in `src/content/site.ts`                                    |
| Replace the profile photo or header cover                        | `public/images/`, then `site.avatar` or `site.banner` in `src/content/site.ts` |
| Replace the browser-tab portrait                                 | `public/favicon-gray.png` (grayscale) and `public/favicon-color.png` (color)  |
| Replace the resume                                                | `public/resume.pdf`, then update `site.resume` in `src/content/site.ts`      |
| Hide the resume button                                           | `site.resume = null`                                                         |
| Add or remove a social link                                      | `src/content/social-links.ts` (email and resume are added automatically)     |
| Add, edit or pin a project                                       | `src/content/projects.ts`                                                    |
| Add a skill                                                      | `src/content/toolbox.ts` and `src/components/sections/tool-logo.tsx`         |
| Add a certificate                                                | `src/content/certificates.ts`                                                |
| Change education, timeline, interests, writing                   | `education.ts`, `learning.ts`, `interests.ts`, `writing.ts`                  |
| Reword any button or label                                       | `src/content/labels.ts`                                                      |
| Turn a feature on or off                                         | `src/config/features.ts`                                                     |
| Hide, reorder, rename or add a section                           | `src/config/sections.tsx`                                                    |
| Change colours, including the theme switch                       | CSS variables at the top of `src/styles/globals.css`                         |
| Change fonts                                                     | `src/lib/fonts.ts`                                                           |

### Recipes

**Add a header cover image.** Put an image in `public/images/` and set `banner` in `src/content/site.ts` to its public path (for example, `"/images/cover.webp"`). Set it back to `null` to restore the default gradient and SVG waves.

**Change the profile photo and tab icon.** Put the square portrait in `public/images/` and update `site.avatar` in `src/content/site.ts`. Replace `public/favicon-gray.png` with its 32×32 grayscale crop and `public/favicon-color.png` with a matching color crop. The tab icon uses the color version while the page is visible and returns to grayscale when the tab is hidden.

**Change the theme-switch colors.** Edit `--theme-toggle-track` and `--theme-toggle-active` in `src/styles/globals.css`.

**Customize the intro CTA.** Edit `site.intro.cta` in `src/content/site.ts`. Keep it short so it reads as a natural next line after the intro.

**Add a social link.** Append `{ id: "youtube", label: "YouTube", handle: "@you", href: "https://…", color: "#ff0033" }` to `src/content/social-links.ts`. The icon-only row under the intro automatically includes configured social links, then email and (when `site.resume` is set) resume. `label` supplies the hover/focus tooltip, `handle` appears in the accessible name, and `color` is used on hover. Built-in icon ids are `github`, `linkedin`, `x`, `hashnode`, `youtube`, `instagram`, `discord`, `medium`, `patreon`, and `website`; an unknown id uses the generic globe. Set `icon` explicitly to choose a different built-in icon.

**Add a skill.** Add a `t("Rust", "#dea584", d("devicon-rust-plain"))` entry in `toolbox.ts` and include the class in `DeviconClass`. Use `s("slug")` for a Simple Icons brand mark (also add it to `SimpleToolIcon` and `simpleIcons`) or `g("name")` for concepts without a brand logo. Logos are grayscale until hovered.

**Add a project.** Put a screenshot in `public/projects/`, then append an object to `projects`. Set `pinned: true` to promote it. Links without an `href` render as a muted "coming soon" pill. To hide the dashed placeholder card, set `upcomingProject = null`.

**Add a certificate.** Drop an image into `public/credentials/` and add an entry:

```ts
{
  id: "my-certificate",
  title: "Certificate name",
  detail: "Issuer · Date · Duration",
  preview: { src: "/credentials/my-certificate.webp", alt: "Describe the certificate", width: 1600, height: 1177 },
  file: "/credentials/my-certificate.pdf",       // optional original
  links: [{ label: "Verify Credential", href: "https://…" }],
}
```

With `preview`, "View Certificate" opens the interactive 3D viewer. Without it, the button opens `file`. Landscape images around 1600 px wide work best; convert a PDF with `pdftoppm -r 200 -png file.pdf out`.

**Add a section.** Create a component (for example `src/components/sections/talks.tsx`), then add one entry to `src/config/sections.tsx`:

```tsx
{ id: "talks", nav: "Talks", title: "Talks", subtitle: "Where I've spoken.", enabled: true, component: TalksSection },
```

The section appears in the page, the side index, and the mobile dock automatically.

## Certificate viewer

`src/components/certificates/` contains a self-contained 3D tilt viewer. The certificate image keeps its original colours; pointer movement and arrow keys tilt it, and touch users can drag it. The animation eases to rest after interaction. When reduced motion is requested, the tilt uses a gentler 8° cap and the pop-up entrance animation is disabled. Tune `MAX_TILT`, `CALM_TILT`, and their easing values in `use-certificate-tilt.ts`; update the pop-up styling in `certificate-viewer.module.css`.

## Structure

```text
src/
  app/            layout, page, sitemap, robots, generated social image, 32×32 profile icon
  components/     layout/ sections/ projects/ certificates/ ui/
  config/         features.ts, sections.tsx
  content/        all editable text and data (typed)
  lib/            contact links, theme, fonts
  styles/         globals.css (tokens first, responsive overrides last)
public/           images, project screenshots, credentials, resume
```

## Deploying to Vercel

1. Push the repository to GitHub and import it in Vercel. No build settings or environment variables are needed.
2. Every push to `main` deploys to production, and each pull request gets a preview URL.
3. In **Settings → Domains**, add your domain. Vercel shows the exact DNS records to create at your registrar (typically an A record for the apex domain and a CNAME for `www`). Use the values it displays.
4. Set `site.url` in `src/content/site.ts` to your final domain so metadata, the sitemap and structured data match.

Vercel's current guidance: https://vercel.com/docs/domains

## Accessibility notes

Semantic landmarks, one `h1`, a skip link, visible focus styles, native `<dialog>` modals (Escape and focus return), and `prefers-reduced-motion` support. Run Lighthouse on your deployment before quoting scores.

## Licence

MIT. See `LICENSE`.
