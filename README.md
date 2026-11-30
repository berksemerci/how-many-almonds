<div align="center">
  <a href="https://howmanyalmonds.com/">
    <img src="assets/almonds.png" alt="How Many Almonds? logo" width="260" />
  </a>

  <h1>How Many Almonds?</h1>

  <p>
    <strong>A not-so-scientific AI water usage calculator.</strong><br />
    Estimate the token count and water footprint of an AI conversation, then see how many almonds it is worth.
  </p>

  <p>
    <a href="https://howmanyalmonds.com/"><strong>Live demo</strong></a>
    ·
    <a href="#how-the-estimate-works">Methodology</a>
    ·
    <a href="#getting-started">Getting started</a>
    ·
    <a href="#feedback">Feedback</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/HTML5-semantic-E34F26?logo=html5&logoColor=white" alt="Semantic HTML5" />
    <img src="https://img.shields.io/badge/CSS3-responsive-1572B6?logo=css3&logoColor=white" alt="Responsive CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=111" alt="Vanilla JavaScript" />
    <img src="https://img.shields.io/badge/build_step-none-244c3a" alt="No build step" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a>
  </p>
</div>

---

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [How the estimate works](#how-the-estimate-works)
- [Prompt presets](#prompt-presets)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [Project structure](#project-structure)
- [Technical notes](#technical-notes)
- [Privacy](#privacy)
- [Contributing](#contributing)
- [Feedback](#feedback)
- [License](#license)

## Overview

**How Many Almonds?** makes the environmental cost of AI conversations easier to picture. Type or paste a prompt, pick an expected response length, and the calculator estimates the conversation's token count, water use, and almond equivalent in real time.

The project is a single static page. It has no backend, no accounts, no package dependencies, and no build step.

## Features

| | Feature | Description |
| :---: | --- | --- |
| 💧 | **Water estimate** | Converts estimated token usage into milliliters and liters |
| 🌰 | **Almond equivalent** | Expresses the result as a fraction of an almond's water footprint |
| ⚡ | **Live recalculation** | Updates on every keystroke and every settings change |
| 🧑‍💻 | **Coding / agent mode** | Applies higher output multipliers for agent-style and coding workloads |
| ✨ | **Prompt presets** | One-click examples, from small talk to a full almond's worth of tokens |
| ↗️ | **Shareable result card** | Renders a 1080 × 1350 PNG card for native sharing or download |
| 📱 | **Responsive layout** | Designed for both desktop and mobile browsers |

## How the estimate works

The model is deliberately simple and fully transparent:

```text
input tokens      = ceil(characters ÷ 3)
output tokens     = ceil(round(characters × response multiplier) ÷ 3)
total tokens      = input tokens + output tokens
water (ml)        = (total tokens ÷ 1,000) × 0.32
almond equivalent = water (ml) ÷ 12,000
```

### Constants

| Conversion | Assumed value |
| --- | ---: |
| Characters → tokens | 3 characters ≈ 1 token |
| Tokens → water | 1,000 tokens ≈ 0.32 ml |
| Water → almonds | 1 almond ≈ 12 liters |

All constants live in a single frozen `assumptions` object at the top of [`script.js`](script.js), so they are easy to review or adjust.

### Response multipliers

The expected output length is modeled as a multiple of the input length:

| Response length | Standard query | Coding / agent query |
| --- | ---: | ---: |
| Short | 1× | 10× |
| Medium | 2× | 15× |
| Detailed *(default)* | 3× | 20× |
| Long | 4× | 35× |
| Very long | 5× | 50× |

> [!IMPORTANT]
> This is an illustrative calculator, not a scientific measurement tool. Real-world resource use depends on the model, hardware, data center location, cooling system, energy mix, request type, and response length. Treat the numbers as a conversation starter, not as data.

## Prompt presets

The preset buttons load a representative prompt and apply a fixed workload size, so results stay comparable no matter which random example text is shown.

| Preset | Assumed characters | Response length | Mode |
| --- | ---: | --- | --- |
| Write me a resume | 5,000 | Short | Standard |
| Fix the bug in this code | 12,000 | Long | Agent |
| Research this topic for me | 6,500 | Medium | Standard |
| Can you create an image? | 15,000 | Very long | Agent |
| Can you edit this text? | 1,250 | Medium | Standard |
| Write a simple chat | 750 | Detailed | Standard |
| How many characters is one almond worth? | 112,500,000 | Very long | Agent |

The last preset is calibrated to reach roughly one full almond (≈ 37.5 million tokens). Editing the prompt text clears any preset values and returns to live character counting.

## Getting started

No installation is needed. Clone the repository and serve the folder with any static file server:

```bash
git clone https://github.com/berksemerci/how-many-almonds.git
cd how-many-almonds
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

> [!TIP]
> Any static server works, for example `npx serve .`. Serving over HTTP rather than opening `index.html` directly keeps the share card's image loading and the Web Share API working as expected.

## Deployment

The site is plain HTML, CSS, and JavaScript, so it can be deployed as-is to any static host, such as GitHub Pages, Netlify, Vercel, or Cloudflare Pages. Upload the repository contents; no build command or output directory configuration is required.

If you deploy under a different domain, update the hard-coded `https://howmanyalmonds.com/` references in:

- `index.html` (canonical URL, Open Graph, Twitter, and JSON-LD metadata)
- `script.js` (`siteUrl`, used in shared text)
- `robots.txt` and `sitemap.xml`

## Project structure

```text
how-many-almonds/
├── assets/
│   ├── fonts/           # Self-hosted Manrope and DM Mono (OFL 1.1)
│   ├── almonds.png      # Brand artwork, also used on the share card
│   ├── favicon.ico      # Browser icon
│   └── favicon-192.png  # App and home screen icon
├── index.html           # Page structure, presets, and SEO metadata
├── LICENSE              # MIT License
├── script.js            # Estimation logic, presets, and share card rendering
├── style.css            # Responsive layout and visual design
├── site.webmanifest     # Web app manifest
├── robots.txt           # Crawler directives
└── sitemap.xml          # Sitemap for search engines
```

## Technical notes

- **Character counting** uses Unicode code points (`Array.from(text).length`), so emoji and most non-Latin characters count as one character each.
- **Number formatting** uses `Intl.NumberFormat` for consistent separators and precision.
- **Share cards** are drawn with the Canvas API. When the browser supports sharing files, the Web Share API is used; otherwise the PNG is downloaded and the share text is copied to the clipboard.
- **Fonts** (Manrope and DM Mono) are self-hosted in `assets/fonts/` under the SIL Open Font License 1.1.
- **Content Security Policy**: a `<meta>` CSP restricts scripts, styles, fonts, and images to the site's own origin. Headers such as `frame-ancestors`, HSTS, and `X-Content-Type-Options` cannot be set from HTML and should be configured on the hosting provider.

### Browser support

Any recent version of Chrome, Edge, Firefox, or Safari. Native file sharing is available mainly on mobile browsers and Safari; other browsers fall back to downloading the card.

## Privacy

All calculations run locally in the browser. Prompt text is never sent to a server, stored, or logged. The page makes no third-party requests: every asset, including fonts, is served from the same origin.

## Contributing

Contributions are welcome, especially better-sourced assumptions for the conversion constants.

1. Fork the repository and create a branch for your change.
2. Keep the project dependency-free and build-free.
3. Test the page locally on both desktop and mobile widths.
4. Open a pull request describing what changed and why. If you change a constant, please cite your source.

## Feedback

Have a suggestion or found a bug? [Open an issue](https://github.com/berksemerci/how-many-almonds/issues) or email [info@howmanyalmonds.com](mailto:info@howmanyalmonds.com).

## License

Released under the [MIT License](LICENSE). The bundled fonts in `assets/fonts/` keep their own [SIL Open Font License](assets/fonts/OFL-Manrope.txt).

---

<div align="center">
  <sub>Made with curiosity, code, and a slightly unreasonable number of almonds.</sub>
</div>
