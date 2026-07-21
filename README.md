# Wraptron Insights

Static Astro site for [Wraptron](https://wraptron.com) — practical product and engineering insights with lead capture via Book Appointment and Contact.

**Site URL:** https://insights.wraptron.com

## Stack

- Astro (static output)
- Tailwind CSS (design tokens)
- Svelte islands (ContactForm, BookingForm)
- Content Collections (Markdown posts)
- `@astrojs/sitemap`, `@astrojs/rss`

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:4321`).

## Production build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Content

Blog posts live in `src/content/posts/` as Markdown with frontmatter (`title`, `description`, `pubDate`, `author`, `tags`, `category`).

## Notes

- Contact and booking forms use client-side mock submit with loading/success/error states. Swap for a real endpoint or Calendly/Cal.com embed when credentials are available.
- No third-party analytics scripts are included yet; wire any future trackers through Partytown.
