# 3DeepLAMedia — Official Website & CMS

Independent Louisiana high school sports coverage, live broadcasts, editorial stories, game logs, and prep history archives for **3DeepLAMedia** (*Three Deep in the Boot*).

- **Live Site:** [https://www.3deeplamedia.org](https://www.3deeplamedia.org)
- **CMS Admin Portal:** [https://www.3deeplamedia.org/admin/](https://www.3deeplamedia.org/admin/)
- **YouTube:** [@3deeplamedia](https://www.youtube.com/@3deeplamedia)
- **NFHS Network:** [3DeepLAMedia](https://www.nfhsnetwork.com/associations/3deeplamedia)
- **X (Twitter):** [@3deeplamedia](https://x.com/3deeplamedia)

---

## Features & Sections

- **The Boot Report (`Articles`):** Filterable and searchable stories, rankings, recaps, sleeper watchlists, and program history with a built-in article reader modal.
- **Games Attended (`Games Attended`):** Sideline log tracking attended matchups, stadiums, parishes, final scores, and rounds (*Regular Season*, *Playoffs*, *Prep Classic*).
- **Matthew's History Vault (`Matthew's History`):** Searchable Louisiana prep archive curated by Matthew Poyner with era and record-type filters and collapsible schedule tables.
- **Three Deep in the Boot Podcast (`Podcast`):** Show overview and direct links to Spotify, YouTube, and Apple Podcasts.
- **About & Contact (`About & Contact`):** Background on the four Jesuit High School alumni co-founders, platform links, live X wire, and direct contact form.
- **Support (`Support`):** Independent coverage support via Venmo (`@threedeepla`).
- **Three Deep Weekly Newsletter:** Weekly email dispatch sign-up section across the site.

---

## Project Structure

```text
3DeeepLA/
├── index.html                  # Main single-page application & UI logic
├── admin/
│   ├── index.html              # Decap CMS entry point
│   └── config.yml              # CMS collections & GitHub backend config
├── data/
│   ├── articles.json           # Published articles (managed via CMS)
│   ├── games.json              # Logged games attended (managed via CMS)
│   └── history.json            # Historical archive records (managed via CMS)
├── functions/
│   └── api/
│       ├── auth.js             # Cloudflare Pages Function for GitHub OAuth start
│       └── callback.js         # Cloudflare Pages Function for GitHub OAuth callback
└── README.md
