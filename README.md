# On Time Typing Services website (ontime.bz)

Fast static website built with [Astro](https://astro.build), hosted on GitHub Pages.
Every push to `main` rebuilds and publishes the site in about 1 to 2 minutes.

## Posting daily updates (from a phone)

The site gets 3 posts a day: a **Daily Brief**, an **FAQ of the day** and a **Service guide**.

1. Open [app.pagescms.org](https://app.pagescms.org) and sign in.
2. Open **OnTime-Typing-Services → Daily updates**.
3. Tap **New update**, or open a draft that is waiting for review.
4. Fill in the title, short summary, post type and date. Add a photo if you have one.
5. Untick **Draft** and press **Save**. The post goes live in 1 to 2 minutes.

Posts saved with **Draft** ticked are not shown on the website.
To change opening hours, phone numbers or show a holiday notice, open **Shop details and hours**.

Staff without a GitHub account can be invited by email from the project's settings in Pages CMS.

### Writing rules

- Each post must be useful on its own. Don't publish near-copies of other posts or of other websites.
- Check news against official sources (ICP, GDRFA, MOHRE, MOFA) before publishing.
- Keep the summary under 170 characters. It is what Google shows.

## Developing

```bash
npm install
npm run dev      # local preview at http://localhost:4321 (shows drafts too)
npm run build    # production build into dist/
```

| What | Where |
| --- | --- |
| Services (one page each) | `src/data/services.ts` |
| Shop details and hours | `src/data/settings.json` |
| Daily posts | `src/content/updates/*.md` |
| Brand colours and fonts | `src/styles/global.css` |
| Pages CMS setup | `.pages.yml` |
