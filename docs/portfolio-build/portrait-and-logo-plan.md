# Portfolio portrait and logo plan

The first design comparison will use **Monochrome Editorial Portrait** as the primary photograph. On desktop, pair it with the Home introduction, with the name, role, and first actions leading the reading order. At phone widths, place the portrait after the introduction and actions. Try the split Home composition with and without the portrait using the same copy. Compare where the role and first action land before choosing the layout. [Source portraits](../../assets/brand/README.md#portraits) · [Portrait comparison](evidence/brand-portraits/portrait-comparison.jpg) · [Existing Home comparison](runs/2026-12-08-2200.md)

The current review puts the editorial portrait on default About, next to the bio on desktop and below it on phones. Home keeps its text-first opening. Use `?portrait=none` for the text-only About comparison or `?portrait=studio&surface=ink` for the Ink comparison. [About comparison and loading measurements](runs/2026-12-08-2300.md)

## Portrait placement

| Original | What the image does well | Proposed placement |
| --- | --- | --- |
| Monochrome Editorial Portrait.png | The square frame leaves room around the face and shoulders, and the light background reads clearly beside Paper. | Primary Home portrait. About is the fallback placement if a Home portrait pushes the introduction or case shortcuts too far down on phones. |
| Cinematic Monochrome Studio Portrait black.png | The square dark backdrop and softer separation from the coat fit an Ink surface. | Optional quiet portrait on a dark About section. Compare this treatment after the primary portrait placement is settled. |
| Dramatic Black-and-White Portrait.png | The tall frame keeps the face prominent and leaves space below it. A square crop would remove much of that composition. | Reserve for a vertical About feature where the tall frame can stay intact. Keep the existing Contact action visually clear before trying it there. |

Use the original square framing for the first Home comparison. Keep the eyes, top of the head, and shoulders visible when trying tighter crops. Keep the person’s name as real page text. When the portrait identifies the subject, use “Portrait of Mohammad Ali Keshavarz” as its alt text. A purely decorative repeat beside equivalent identification can use empty alt text. Make project pages lead with verified case artifacts.

### Delivery estimates

All three source images are opaque RGB PNGs. Temporary WebP encodes at quality 82 gave the following sizes. These samples were generated from the source pixels and were not applied to the website.

| Portrait | Source dimensions | Source bytes | 384 px wide | 640 px wide | 960 px wide |
| --- | ---: | ---: | ---: | ---: | ---: |
| Editorial | 1,254 × 1,254 | 2,248,072 | 10,022 B | 30,338 B | 69,282 B |
| Studio | 1,254 × 1,254 | 1,911,492 | 7,172 B | 21,034 B | 45,836 B |
| Dramatic | 941 × 1,672 | 2,004,996 | 12,116 B | 33,826 B | — |

The 960 px sample for Dramatic would require upscaling beyond its source width. Keep the original PNGs as masters. For the prototype, produce responsive derivatives, declare dimensions to reserve space, and set `sizes` to match the actual desktop and phone slots. Compare the selected resource and transferred bytes in the browser. Inspect image quality against the originals at display size. Load the main portrait eagerly if it appears in the first viewport. Use high fetch priority only if testing shows that it is the Largest Contentful Paint element. Lazy-load lower portraits.

## Logo placement

| Surface | Use now | Optional once lettering is stable |
| --- | --- | --- |
| Paper header | `logo.svg`, the dark monogram with its original red accent. The Home link keeps the accessible name “Mohammad Ali Keshavarz home.” | Keep the monogram in the navigation. Consider the dark horizontal lockup for a roomy About signature or closing block. |
| Ink header or Contact | `logo-secondary.svg`, the supplied light monogram. A decorative mark beside an existing heading can use empty alt text. | Consider `Untitled-1-07.svg` for one spacious closing signature on Ink. |
| Self-contained editorial panel | Use the monogram with adjacent Inter HTML text if a full name needs to appear here now. | `Untitled-1-04.svg` includes a dark rectangle and suits a deliberate plaque with visible edges. |

Chromium loaded all five SVGs. The two monograms are path-based. The three horizontal files use live text, and Chromium reported Liberation Serif for both text elements in each file. The rendered surname showed irregular spacing at 260 CSS px. Keep these originals intact and use the full lockup after a type-stable export from the design source is available. Compare the new export to the original lettering on Paper and Ink at the actual display width. [Chromium logo specimen](evidence/brand-portraits/chromium-logo-specimen.png) · [Earlier font check](runs/2026-12-07-0500.md)

The original dark and light SVG fills measure 16.17:1 against Paper and 16.46:1 against Ink respectively. The original red accent measures 3.51:1 on Paper and 4.65:1 on Ink. Preserve the artwork fills. Use Ink for ordinary text on Paper and Paper for ordinary text on Ink. Check focus, hover, borders, and text on both surfaces before extending the site to a whole-site dark theme. Existing Ink sections can already use the correct inverse monogram. [MAK FRAME identity guidance](https://github.com/mohammadAliKeshavarzSarkar/MAK-University-System/blob/3d9eee0/design/frame-guidebook.md#31-logo-required-usage-roles-provisional)

## Implementation order

1. **Home portrait comparison.** Build a reversible variant using only the editorial portrait. Check 320, 390, 1024, and 1440 CSS px, including 200% root text. Compare role and action placement, crop, font and image loading, layout shifts, and LCP under the same test conditions. Test keyboard and touch paths to a case. Ask first-time readers what Mohammad Ali does and which action they would take.
2. **About placement.** Use the editorial portrait on About if the Home comparison favors the existing text-first layout. If Home keeps the editorial portrait, try the studio portrait on a dark About section only if it adds a distinct moment. Keep the dramatic image available for a tall composition.
3. **Horizontal lockup check.** Review an outlined or otherwise type-stable export against the brand source. Test it on light and dark surfaces at the planned sizes. Choose at most one visible signature per page where the full name adds context.
4. **Dark theme comparison.** Start by extending the palette and contrast checks from the existing Ink Contact section. Keep light and dark marks paired with the surface behind them. Check theme persistence, preference handling, keyboard focus, and image transfers before selecting a default. Keep the portrait static for the first layout comparison so readers can evaluate composition independently of motion.

This review inspected the source files, sampled image encoding, and rendered the logo specimens in Chromium. No portfolio pages or live deployments were changed, and no reader sessions took place.

[Home portrait prototype, layout measurements, and browser results](runs/2026-12-08-manual-home-portrait.md)

[About portrait prototype, layout measurements, and browser results](runs/2026-12-08-2300.md)

[Paper and Ink About comparison with the same portrait](runs/2026-12-09-0000.md)

[Studio versus editorial portrait on the same Ink layout](runs/2026-12-09-0200.md)

[Contact signature with the original monogram and Inter text](runs/2026-12-09-0300.md)
