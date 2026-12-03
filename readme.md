# STNET Radio Website

Welcome to the source code repository for **STNET Radio**, a web platform dedicated to podcasts, storytelling, and audio content. This project supports a dual-language interface (English and Thai) and features a responsive design tailored for listeners.

## 📖 Project Overview

STNET Radio is built to be "A Home for Podcasts," offering curated listening experiences, original series, and a premium subscription service known as **SNR+**.

### Key Features
* **Multi-language Support**: 
    * **English**: Default experience located at the root.
    * **Thai**: Localized experience located in the `/th/` directory.
* **Dynamic Podcast Listing**: A dedicated section to browse and filter podcasts (Originals, History, Documentary).
* **Responsive Design**: Optimized for mobile and desktop with custom breakpoints and touch-friendly navigation.
* **Premium Integration**: Informational pages for **STNET Radio+** (Ad-free listening, bonus content).
* **Custom Typography**: Utilizes *Chillax* for branding and *IBM Plex Sans Thai / Poppins / Source Sans 3* for UI text.

## 📂 Directory Structure

```text
website/
├── index.html           # "Under maintenance" placeholder (served at the repo root only)
├── wrangler.jsonc       # Cloudflare static-assets config (serves ./public)
├── CNAME
└── public/              # The actual website — deploy this directory
    ├── index.html       # English homepage (default language, no prefix)
    ├── th/              # Thai site (/th/…) mirrors the English tree
    ├── help/            # Help / Support centre (EN)  — /support redirects here
    │   └── …            # getting-started, guides, plus, gumroad, rewrite, archive, announce, forwarding
    ├── th/help/         # Help / Support centre (TH)
    ├── blog/            # Blog list (EN) + post.html template; posts live at /blog/<slug>
    ├── th/blog/         # Blog list (TH);                   posts live at /th/blog/<slug>
    ├── CSS/  JavaScript/  fonts/  img/
    ├── _redirects       # /support aliases + clean blog permalinks
    └── _headers
```

### Languages
* English = no prefix (`/`, `/podcast/`, `/help/`, `/blog/`)
* Thai = `/th` prefix (`/th/`, `/th/podcast/`, `/th/help/`, `/th/blog/`)
* `/ไทย` is kept only as a redirect to `/th/`.

### Blog
Posts are written in the Workat dashboard (`workat.stnetradio.com/dashboard`) and served by the
Workat Cloudflare Worker (`/api/public/blog`). The pages here only render them. Permalinks are clean
paths — `/blog/my-post`, never `?id=` or `.html`.

### Support site
The Help Center content came from `STNETRadio/support` (EN) and `STNETRadio/THA-SUPPORT` (TH).
Notices shown on it are managed from the Workat dashboard.

## 🛠️ Tech Stack

  * **HTML5**: Semantic markup for accessibility and SEO.
  * **CSS3**:
      * Uses **CSS Variables** (`var(--red)`, `var(--bg)`) for consistent theming.
      * **Flexbox & Grid** layout systems.
      * Animations (Fade-in, Slide-in) for visual engagement.
  * **JavaScript (Vanilla)**: Used for dynamic content rendering (Podcast grid), mobile navigation toggles, and sticky header logic.

## 🚀 Getting Started

To view the website locally:

1.  **Clone or Download** this repository.
2.  Open `index.html` in your preferred web browser.
3.  Navigate through the links to explore different sections (Podcasts, SNR+, Thai version).

> **Note**: Some font files are served locally from the `/fonts/` directory. Ensure this folder is present for correct typography rendering.

## 🎨 Customization

### Branding

Global styles are defined in `CSS/brand.css`. You can adjust the following variables to change the look and feel:

  * `--red`: Primary brand accent color.
  * `--bg`: Background color.
  * `--text`: Main text color.

### Adding Podcasts

Podcast data is handled via the JavaScript files located in `JavaScript/podcast/`. To update the list, verify the data source referenced in `index.js`.

## 📜 License & Copyright

**© 2025 STNET Radio.** All rights reserved.

  * Privacy Policy: `/Privacy-Policy.html`
  * Terms of Service: `/Terms-of-Service.html`