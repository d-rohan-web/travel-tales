# Roads & Pages

A travel site for stories, blog posts, vlogs and books. It's a static site (Astro), so it's fast, free to host and handles traffic spikes. Your friend edits everything at `/admin`.

## Run it locally

```bash
npm install
npm run dev        # site at http://localhost:4321
npm run cms        # in a 2nd terminal: lets /admin save to your local files without logging in
```

Open http://localhost:4321/admin and click **Login**. If it says "Login with GitHub", the `npm run cms` helper isn't running.

## Deploy (about 15 minutes, free)

1. The editor already points at `d-rohan-web/travel-tales` (`public/admin/config.yml`).
2. On [Netlify](https://app.netlify.com): **Add new site → Import from GitHub**, then pick the repo. The build settings are detected automatically.
3. On GitHub, go to **Settings → Developer settings → OAuth Apps → New**. Set the callback URL to `https://api.netlify.com/auth/done`.
4. On Netlify, go to **Site configuration → Access & security → OAuth → Install provider → GitHub** and paste the client ID and secret.
5. Give your friend write access to the repo. They log in at `https://your-site/admin` with GitHub.

Each publish from `/admin` commits to GitHub, and Netlify rebuilds in about a minute. Add a custom domain under Netlify's **Domain management**.

## The three money options

Choose under **/admin → Site settings → Money mode**. Nothing else needs to change.

| Mode | Stories | Books | Ads (if AdSense ID set) |
|---|---|---|---|
| **A — free** | Free | Full text readable on the site | Yes |
| **B — books** | Free | Sample chapter + "Buy" button to the store link | Yes |
| **C — members** | Ones marked "Members only" show just the summary + "Become a member" | Sample + membership link | No |

- **Buy me a coffee:** the header button opens a panel with 1, 3 or 5 coffees or a custom amount, in ₹ or $. Set the prices and payment methods in Site settings:
  - ₹: UPI ID (opens GPay/PhonePe/Paytm on phones) and a Razorpay Payment Page link.
  - $: a Stripe Payment Link, a PayPal.me username and a Buy Me a Coffee page.
  - Only methods you fill in are shown. Until any are set, the panel shows a disabled preview.
  - These are payment links, so no server is needed. For in-page checkout later, add a serverless function that creates the Razorpay or Stripe order (see the note at the top of `src/components/Support.astro`).
- **Selling books:** create the product on Gumroad or Lemon Squeezy and paste its link into the book's **Store link**.
- **Membership (C):** run it on Patreon, Ghost or Ko-fi and put the full members-only story there. The site never publishes the full text of members-only stories, so it can't be read from the page's source.
- **Vlogs:** upload to YouTube and paste the link. The player only loads when someone clicks play.

## Reader tools

Story, blog and book pages have a side panel with these tools:
- text size
- **Snap**: select a line to turn it into a shareable quote image (1080×1350, Instagram-ready)
- highlighter, saved on the reader's device
- share link
- focus mode
- "continue where you left off"

## Where things live

- `src/content/{stories,blog,vlogs,books}/*.md` holds the content. `/admin` writes these files.
- `src/data/settings.json` holds the site name, bio, money mode and links.
- `src/styles.css` controls the whole look: colours are at the top, with a dark theme below them.
