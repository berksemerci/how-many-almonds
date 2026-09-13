# How Many Almonds?

A playful, browser-based calculator that estimates the water footprint of an AI conversation and translates it into an almond equivalent.

Try it at [howmanyalmonds.com](https://howmanyalmonds.com/).

## What it does

- Estimates input tokens from the number of characters entered
- Projects output tokens based on the selected response length
- Provides separate response profiles for standard and coding/agent queries
- Converts the estimated token count into milliliters and liters of water
- Expresses the result as an equivalent share of an almond's water footprint
- Generates a downloadable result card and uses the native share sheet when supported
- Includes example prompts for quickly exploring different workloads

## How the estimate works

The calculator currently uses these deliberately simple assumptions:

| Conversion | Assumption |
| --- | ---: |
| Characters to tokens | 3 characters = 1 token |
| Tokens to water | 1,000 tokens = 0.32 ml |
| Water to almonds | 1 almond = 12 liters |

The selected response length determines an output-to-input multiplier. Standard queries use multipliers from 1x to 5x; coding/agent queries use multipliers from 10x to 50x.

These figures are illustrative estimates, not measurements. Actual resource consumption varies by model, hardware, data center, energy source, cooling system, request type, and response length.

## Run locally

The project has no build step or package dependencies. Serve the repository with any static file server:

```bash
git clone https://github.com/berksemerci/how-many-almonds.git
cd how-many-almonds
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in a browser.

## Project structure

```text
.
├── assets/          # Almond artwork and favicon
├── index.html       # Page structure, metadata, and copy
├── script.js        # Estimation, presets, and sharing logic
├── style.css        # Responsive layout and visual design
├── site.webmanifest # Web app metadata
├── robots.txt       # Crawler directives
└── sitemap.xml      # Search engine sitemap
```

## Technology

Built with semantic HTML, modern CSS, and vanilla JavaScript. The interface is responsive and requires no framework, bundler, or backend.

## Feedback

Questions and feedback are welcome at [info@howmanyalmonds.com](mailto:info@howmanyalmonds.com).
