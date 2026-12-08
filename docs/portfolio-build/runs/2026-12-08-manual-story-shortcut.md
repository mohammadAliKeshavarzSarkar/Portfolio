# December 8 · Manual run for the story-led Home

The story-led opening now places **Browse projects** beside **See how I work**. The new link jumps to Selected work and gives someone looking for a specific ability a direct route from the intro. The story action still leads to the Kala Chemie reflection. This follows the client and hiring-manager paths rehearsed in the [06:00 run](2026-12-08-0600.md). [Home source](../../../experiments/bonyanx-annotation/src/main.tsx)

Compare `/?labels=abilities&journey=story` on this build and on [the prior build](https://github.com/mohammadAliKeshavarzSarkar/Portfolio/commit/f2ad68aaadaee460d5b3425e5df780055840d1e7). The cases, labels, and story copy are the same. Give each first-time reader one version and ask them to find an example of catalog administration. Record what they choose first and whether they reach Poushesh Caspian without prompting.

## Verification

- The TypeScript and Vite production build and all 90 Chromium reflow checks passed.
- At 320 × 640, 390 × 844, and 1440 × 1000 CSS px, the new link fit in the initial viewport and both story actions reached and focused their section headings. With reduced motion, the check used keyboard activation at 320 and 1440 CSS px and emulated touch at 390 CSS px.
- Selected work exposed all five project links. The Poushesh Caspian case opened with focus on its heading, and the explicit return restored focus to its Home link and kept the story and ability-label settings.

This was a scripted rehearsal. No first-time reader tested the shortcut. The work was recorded as a manual run, separate from the hourly records.
