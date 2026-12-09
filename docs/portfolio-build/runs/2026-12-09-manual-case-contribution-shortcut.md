# December 9 · Try a shortcut to My contribution

The four text-led case studies now support an optional **Jump to my contribution** link beneath the opening summary. It uses a native anchor to reach the existing contribution heading. Browser Back restores the opening scroll position and the shortcut’s focus. Forward returns to the contribution heading. A direct `#project-contribution` link also focuses that section on the regular case page. The existing case copy and directory reader comparison are unchanged. [Case evidence](../project-evidence.md) · [Navigation source](../../../experiments/bonyanx-annotation/src/main.tsx)

| Version | Example route |
| --- | --- |
| Standard case | `/work/kala-chemie.html#project-story` |
| Shortcut | `/work/kala-chemie.html?case-jump=contribution#project-story` |
| Direct contribution link | `/work/kala-chemie.html#project-contribution` |

## Verification

- Twelve scripted Chromium journeys checked all four cases, with keyboard at 320 and 1440 CSS px and emulated touch at 390 CSS px. The 320 px profile used 200% root text, and all three used reduced motion. The checks covered the default direct contribution link, the shortcut, Back, Forward, heading visibility and focus, and the next Tab stop on the case return link.
- On the 320 CSS px profile at 200% text, the link jumped past 1,426–1,477 px of scroll across the four cases. Back restored the original position in all four checks. This is a layout measurement, with no reader timing or comprehension claim.
- The static build, case-return suite, and 230 reflow checks passed. Two axe-core scans of the Kala Chemie treatment found zero violations in the tested WCAG A/AA and best-practice rules. The build reported 77.19 kB gzip for shared JavaScript and 3.77 kB for CSS, compared with 76.99 and 3.75 kB in the previous build. The shortcut adds no media or font requests.

No first-time readers or physical devices took part. The next check is whether visitors scanning for individual work use the shortcut and can still explain the brief afterward.
