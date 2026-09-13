<div align="center">
  <a href="https://howmanyalmonds.com/">
    <img src="assets/almonds.png" alt="How Many Almonds?" width="280" />
  </a>

  <h1>How Many Almonds?</h1>

  <p>
    <strong>A not-so-scientific AI water usage calculator.</strong><br />
    Turn an AI conversation into an estimated water footprint—and see how many almonds it is worth.
  </p>

  <p>
    <a href="https://howmanyalmonds.com/"><strong>Try the live calculator →</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/HTML5-semantic-E34F26?logo=html5&logoColor=white" alt="Semantic HTML5" />
    <img src="https://img.shields.io/badge/CSS3-responsive-1572B6?logo=css3&logoColor=white" alt="Responsive CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=111" alt="Vanilla JavaScript" />
    <img src="https://img.shields.io/badge/dependencies-0-244c3a" alt="Zero dependencies" />
  </p>
</div>

---

## About

**How Many Almonds?** makes the environmental scale of AI conversations easier to grasp. Enter a prompt, choose an expected response length, and the calculator estimates the conversation's token count, water use, and almond equivalent in real time.

Everything runs in the browser. There is no backend, account, build step, or package dependency.

## Highlights

| | Feature | Description |
| :---: | --- | --- |
| 💧 | Water estimate | Converts estimated token usage into milliliters and liters |
| 🌰 | Almond equivalent | Turns an abstract resource estimate into a familiar comparison |
| ⚡ | Instant feedback | Recalculates as the prompt or response profile changes |
| 🧑‍💻 | Agent mode | Models longer coding and agent-style responses separately |
| ✨ | Prompt presets | Demonstrates a range of everyday and high-volume workloads |
| ↗️ | Shareable results | Creates a branded result card for download or native sharing |
| 📱 | Responsive interface | Works across desktop and mobile browsers |

## How the estimate works

The calculator uses a deliberately simple and transparent model:

```text
input tokens      = ceil(characters ÷ 3)
output tokens     = ceil((characters × response multiplier) ÷ 3)
total tokens      = input tokens + output tokens
water (ml)        = (total tokens ÷ 1,000) × 0.32
almond equivalent = water (ml) ÷ 12,000
```

### Assumptions

| Conversion | Value |
| --- | ---: |
| Characters → tokens | 3 characters ≈ 1 token |
| Tokens → water | 1,000 tokens ≈ 0.32 ml |
| Water → almonds | 1 almond ≈ 12 liters |

Response multipliers vary by the selected profile:

| Response length | Standard query | Coding / agent query |
| --- | ---: | ---: |
| Short | 1× | 10× |
| Medium | 2× | 15× |
| Detailed | 3× | 20× |
| Long | 4× | 35× |
| Very long | 5× | 50× |

> [!IMPORTANT]
> This project is an illustrative calculator, not a scientific measurement tool. Actual resource use varies by model, hardware, data center, cooling system, energy source, request type, and response length.

## Quick start

No installation is required. Clone the repository and serve it with any static file server:

```bash
git clone https://github.com/berksemerci/how-many-almonds.git
cd how-many-almonds
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000) and start typing.

## Project structure

```text
how-many-almonds/
├── assets/
│   ├── almonds.png      # Brand artwork
│   └── favicon.ico      # Browser icon
├── index.html           # Content, metadata, and page structure
├── script.js            # Calculator, presets, and sharing logic
├── style.css            # Responsive interface and visual system
├── site.webmanifest     # Installable web app metadata
├── robots.txt           # Search crawler directives
└── sitemap.xml          # Search engine sitemap
```

## Built with

- Semantic HTML5
- Modern, responsive CSS
- Vanilla JavaScript
- Canvas API for shareable result cards
- Web Share API with a download fallback

The site is intentionally framework-free and can be deployed to any static hosting provider.

## Feedback

Have a suggestion or found an issue? Open a GitHub issue or email [info@howmanyalmonds.com](mailto:info@howmanyalmonds.com).

<div align="center">
  <sub>Made with curiosity, code, and a slightly unreasonable number of almonds.</sub>
</div>
