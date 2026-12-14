# Two offline Home studies

With Node 24, run npm run build:static in ../bonyanx-annotation first. From this folder, run node build.mjs followed by node check.mjs with CHROMIUM_BIN set to your Chromium executable. Both commands accept the same optional output folder, default /tmp. Open MAK-Index.html and MAK-Portrait.html locally.

Uses the current project records, supplied monograms, editorial portrait, licensed Inter and the Home illustrations in project order. Verify order against the rendered Home when editing the project set. Native disclosures stand in for the detailed pages here. Keep direct URLs for production.

[Comparison and next decision](../../docs/portfolio-build/runs/2026-12-14-manual-home-directions.md)

## Project index surface and portrait study

Build as above. MAK-Compare.html lets you switch between the original Paper and Ink logo pairings and adjust portrait size independently. MAK-Paper.html and MAK-Ink.html remove the study controls and adapt portrait size to viewport width. Run node compare.mjs for the controls and node check.mjs /tmp --clean for the two clean previews. Both checks accept a different output directory as their first argument.

[Results and integration notes](../../docs/portfolio-build/runs/2026-12-14-manual-index-surfaces.md)
