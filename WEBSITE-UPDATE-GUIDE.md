# DABL Studio — Website Update Guide

This guide describes the current site structure and points to the source files for its content, routes, assets, and deployment. Check the rendered page as well as its data when making changes.

---

## Table of Contents

1. [Global (Header, Footer, Meta)](#global)
2. [Home Page](#home-page)
3. [About Page](#about-page)
4. [Services Page](#services-page)
5. [Routes and Navigation](#routes-and-navigation)
6. [Selected Work Page](#selected-work-page)
7. [Portfolio Page](#portfolio-page)
8. [Images & Assets](#images--assets)
9. [SEO & Anti-AI Scraping](#seo--anti-ai-scraping)
10. [Deployment](#deployment)
11. [Content Update Checklist](#content-update-checklist)

---

## Global

### Site Meta Tags & SEO
**File:** `index.html`

| Item | Current Value |
|------|---------------|
| Page title | `DABL Studio \| Economic Development Strategy & Consulting` |
| Meta description | `DABL Studio is an economic development consultancy working with cities, nonprofits, and institutions to design initiatives that expand opportunity and strengthen neighborhood economies.` |
| Keywords | Existing Chicago policy, planning, equity, economic development, and community investment terms, plus climate policy, climate finance, energy transition, just transition strategy, and climate resilience advisory |
| Anti-AI meta tags | `noai`, `noimageai`, GPTBot/CCBot/Google-Extended blocked |
| OG URL | `https://dablstudio.com/` |
| OG image | `https://dablstudio.com/og-image-ds.png` (`public/og-image-ds.png`) |
| Canonical URL | `https://dablstudio.com/` |
| JSON-LD | `ProfessionalService` schema with Chicago and United States service areas, plus `WebSite` schema; `sameAs` is currently empty |

**To update:** Edit the values directly in `index.html`. Keep social-preview metadata in this static file and point it to a PNG in `public/` using an absolute HTTPS URL (recommended image size: 1200×630px).

---

### Header / Navigation
**File:** `src/components/Header.tsx`

| Item | Current Value |
|------|---------------|
| Brand | `DABL_STUDIO` |
| Nav links | `Home`, `About`, `Work & Services` |
| Contact link | `/services#contact` |

**To update:** Edit the `navItems` array or brand text. Selected Work and Portfolio are not in the header navigation. Home and Services link to Selected Work; Portfolio is accessible directly at `/portfolio`.

---

### Footer
**File:** `src/components/Footer.tsx`

| Item | Current Value |
|------|---------------|
| Brand name | `DABL_STUDIO` |
| Tagline | `Economic development consultancy working with cities, nonprofits, and institutions to build stronger local economies.` |
| Email | `hello@dablstudio.com` |
| LinkedIn URL | `https://www.linkedin.com/in/michaelleejohnson19/` |
| Navigation links | Home, About, Work & Services, Contact |

There is currently no Privacy Policy link in the footer.

---

## Home Page
**File:** `src/pages/Home.tsx`

### Hero Section
| Item | Current Value |
|------|---------------|
| Hero image | `src/assets/hero-cityscape.jpg` (shown differently on desktop and mobile) |
| Headline | `Building Stronger Local Economies Through Strategy, Research & Community Investment` |
| Subheadline | `Working with cities, nonprofits, and institutions to design initiatives that expand opportunity and strengthen local economies.` |
| Primary CTA | `Get in Touch` → `/services#contact` |
| Secondary CTA | `View Services` → `/services` |

### Value Strip
The three value-strip items (Strategy, Analysis, Implementation) are defined inline in the component.

### Areas of Work
Edit the `expertise` array. Each object has `title`, `description`, and `items` (bullet list).

### Selected Experience
Edit the `experiences` array. Each object has `title` and `description`.
- Each project row links to its matching project on `/work`.
- The separate **View All** link opens `/work`; the "Selected Work" heading itself is not a link.

### Bottom CTA
| Item | Current Value |
|------|---------------|
| Heading | `Every Project Starts With a Conversation` |
| Response time note | `We typically respond within 5–7 business days.` |

---

## About Page
**File:** `src/pages/About.tsx`

### Hero Section
| Item | Current Value |
|------|---------------|
| Headline | `The Person Behind the Work` |
| Description | Founder introduction and professional background |

### Bio / Founder Section
| Item | Current Value |
|------|---------------|
| Profile photo | `src/assets/about-profile.jpg` |
| Founder introduction | Two paragraphs |

### DABL Studio Overview
Three paragraphs appear after the founder hero and before credentials.

### Credentials
Edit the `credentials` array. Three categories:
- **Education** — degree names
- **Professional Background** — experience items
- **Sector Experience** — sector items

The file also declares a `values` array, but the current page does not render it. Editing that array alone will not change the visible page.

---

## Services Page
**File:** `src/pages/Services.tsx`

### Hero Section
| Item | Current Value |
|------|---------------|
| Headline | `Turning Complex Challenges Into Fundable Projects` |
| Hero image | `src/assets/community-planning.jpg` |

### Service Areas
Edit the `services` array. The four capability areas cover climate finance and energy transition; infrastructure, real estate, and capital planning; economic development and community investment; and applied research and project advisory.

### Engagement Models
Edit the `engagementModels` array. Each has `title` and `description`.

### Methodology
Edit the `methodology` array. Each has `step`, `title`, and `description`.

### Client Types
Edit the `clientTypes` array. Each has a `category` and `items`.
- **"See Clients' Projects"** link at bottom → navigates to `/work`

### Contact Form
| Item | Current Value |
|------|---------------|
| Contact email | `hello@dablstudio.com` |
| Form configuration | `FORM_EMBED_URL` in `src/pages/Services.tsx` |
| Supported providers | Microsoft Forms and Google Forms |
| Current state | The URL is empty, so the page displays “Form Coming Soon” and an email link |
| Response time | `5–7 business days` |

---

## Routes and Navigation
**Route configuration:** `src/App.tsx`

| Route | Page | Availability |
|-------|------|--------------|
| `/` | Home | Header and footer |
| `/home` | Redirect | Redirects to `/` |
| `/about` | About | Header and footer |
| `/services` | Current Services page | Header and footer, labeled “Work & Services” |
| `/work` | Selected Work | Linked from Home project rows and Services |
| `/portfolio` | Portfolio | Direct route; not in header/footer navigation |
| `/services-two` | Redirect | Redirects to `/services` |

`src/pages/Services.tsx` is the current Services page. `src/pages/Services_archive.tsx` is not exported or routed; changes there do not update the live page.

---

## Selected Work Page
**File:** `src/pages/SelectedWork.tsx`
**Route:** `/work`
**Status:** Live — linked from Home project rows and the “See Clients' Projects” link on Services. It is not in the header navigation.

### Project Data
The page currently displays five text-based projects. Edit the `projects` array. Each project object has:

| Field | Description |
|-------|-------------|
| `title` | Project name |
| `client` | Client/partner name |
| `year` | Year or date range shown |
| `category` | Category tag |
| `description` | Project summary paragraph |
| `outcomes` | Array of key outcome bullet points |

Projects use a consistent two-column text layout for project details and outcomes. There are no project images or image placeholders on this page.

### Bottom CTA
| Item | Current Value |
|------|---------------|
| Heading | `Interested in Working Together?` |
| CTA link | `/services#contact` |

---

## Portfolio Page
**File:** `src/pages/portfolio/Portfolio.tsx`
**Route:** `/portfolio`
**Status:** Directly accessible by URL; not included in the site navigation.

The `projects` array contains professional engagements and clearly labeled graduate projects. Each entry includes its project type, client or context, year, category, description, outcomes, image path, and image alt text. Graduate proposals and modeled savings are identified as such; do not present them as completed client work or realized results.

The page uses simple vector illustrations in `public/portfolio/` as project imagery. Replace them only with approved project imagery. The category labels are display-only; they do not filter projects.

---

## Images & Assets

### Raster images currently used by pages
| File | Used In | Description |
|------|---------|-------------|
| `hero-cityscape.jpg` | Home hero | Chicago skyline |
| `about-profile.jpg` | About hero | Founder portrait (shown at large screen sizes) |
| `community-planning.jpg` | Services hero | Community planning session |

Portfolio uses six symbolic SVG placeholder illustrations in `public/portfolio/`: `climate-finance.svg`, `energy-transition.svg`, `small-business.svg`, `civic-strategy.svg`, `housing-development.svg`, and `neighborhood-planning.svg`. There are no image placeholders on Services or Selected Work.

The static social-preview image is `public/og-image-ds.png`, referenced by an absolute HTTPS URL in `index.html`.

---

## SEO & Anti-AI Scraping

### SEO Files
| File | Purpose |
|------|---------|
| `index.html` | Meta tags, JSON-LD structured data, keywords |
| `public/sitemap.xml` | XML sitemap with the home, about, services, work, and portfolio pages |
| `public/robots.txt` | Bot access rules |

### robots.txt Configuration
**File:** `public/robots.txt`

**Allowed bots:** Googlebot, Bingbot, Slurp, DuckDuckBot, Yandex, Twitterbot, facebookexternalhit, LinkedInBot, Slackbot, WhatsApp

**Disallowed AI crawlers:** GPTBot, ChatGPT-User, CCBot, Google-Extended, anthropic-ai, ClaudeBot, Claude-Web, cohere-ai, Bytespider, PerplexityBot, Applebot-Extended, FacebookBot, Meta-ExternalAgent, omgili, Diffbot, img2dataset, Amazonbot

**Disallowed scrapers:** SemrushBot, AhrefsBot, MJ12bot, DotBot, PetalBot

`robots.txt` provides crawl directives for compliant bots; it is not access control and cannot guarantee that a bot will comply.

### To add new pages to sitemap:
Register the route in `src/App.tsx`, make the page reachable as appropriate, and add its canonical public URL to `public/sitemap.xml`. The `/services-two` redirect is not a separate sitemap page.

---

## Deployment
**Workflow:** `.github/workflows/deploy.yml`

Pushing to `main` starts the GitHub Actions workflow. It sets up Node.js 20, runs `npm ci` and `npm run build`, then deploys the `dist/` directory to GitHub Pages. For `npm ci` to succeed, `package.json` and `package-lock.json` must stay in sync. The current lockfile lacks entries for the declared `@lovable.dev/vite-plugin-dev-server-bridge` and `@lovable.dev/vite-plugin-hmr-gate` dependencies, so the workflow's dependency-install step currently needs the lockfile corrected before deployment can complete.

---

## Content Update Checklist

- [ ] Verify claims, dates, client names, and outcomes before publishing.
- [ ] If configuring the Services contact form, set `FORM_EMBED_URL` in `src/pages/Services.tsx` to the provider's embed URL and test the rendered form. Leave it empty to show the email fallback.
- [ ] Use approved project imagery and accurate alt text when replacing Portfolio SVGs.
- [ ] Keep social-preview metadata in static `index.html`; use an absolute HTTPS URL to a PNG in `public/`.
- [ ] When adding a page, update its route, navigation links if needed, and `public/sitemap.xml`.
- [ ] Run the production build and confirm the GitHub Actions deployment succeeds.
