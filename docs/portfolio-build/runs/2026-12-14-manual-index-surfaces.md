# Project index · surface and portrait comparison

[Build and tests](../../../experiments/home-study/README.md) · [Desktop](../evidence/MAK-surfaces.png) · [Phones](../evidence/MAK-phones.png)

Starting with 1c05823, hold copy and project order fixed. Switching Paper and Ink also selects the matching unmodified SVG. Chromium with scripting off showed identical measured row position, portrait width, complete row count and hero bottom across the two colors for each portrait setting and viewport. At 1440 × 900 the larger portrait grew from 170 to 270 CSS px without pushing down work. At 390 × 844 it cost 46 px of additional scrolling. The tester adds controls on mobile, so measure the clean versions separately.

| Clean viewport | First row top | Complete entries |
| --- | ---: | ---: |
| 1440 × 900 | 188 | 5 |
| 1366 × 768 | 166 | 5 |
| 1024 × 900 | 188 | 5 |
| 390 × 844 | 549 | 2 |
| 320 × 640 | 471 | 1 |
| 844 × 390 | 505 | 0 |

Clean builds enlarge the portrait on desktop, tighten short desktop rows and reserve more space for work on short phones. Both passed keyboard or emulated touch opening of all five entries, viewport width and fragment checks. The Work link remains the shortcut on short landscape screens. No reader testing. Paper is my editorial preference for separation around the dark project illustrations. No observed geometry advantage.

Next test direct case links and browser history in the React branch. Retain the existing public site during comparison. The illustrations are editorial and delivered client screens remain unverified.
