# Kala Chemie preview experiment

Run npm run build:static from ../bonyanx-annotation first to supply the licensed Inter font and its notice. From this directory use:

```sh
node build.mjs
CHROMIUM_BIN=/usr/bin/chromium node check.mjs
```

Open /tmp/MAK-card.html offline. The template is build input. No production route or dependency was added.

case.png is a Chromium capture of the portfolio’s own work/kala-chemie.html at 90c28c3, 1120 × 850 CSS viewport, device scale 1.5, full page with reduced motion and fonts ready. It illustrates the explanation of credit. It cannot verify delivery of a client interface. The percentage crop depends on this specific capture. If replacing it, measure the target bounds again and inspect both states. The article is a condensed study version.

[Decision and tests](../../docs/portfolio-build/runs/2026-12-14-manual-kala-card.md)

## Scroll comparison

From the same directory and with the same dependencies, run:

```sh
node build.mjs /tmp/MAK-scroll.html scroll
CHROMIUM_BIN=/usr/bin/chromium node check-scroll.mjs /tmp/MAK-scroll.html
```

Open the file locally. At desktop size the contribution heading controls the wipe. Try reversing midway, opening the case link and using browser Back. Narrow, short, reduced-motion and unsupported browsers receive two inline views. The small shared script restores link focus. Scrolling and case links work without scripting.

[Observations and limits](../../docs/portfolio-build/runs/2026-12-14-manual-kala-scroll.md)
