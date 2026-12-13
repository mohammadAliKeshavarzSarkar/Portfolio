# Contact pixel study · December 13

The [GitHub homepage](https://github.com/) showed colorful squares around its opening illustration in Chromium. The owner described the pointer trail. The capture alone did not establish GitHub’s timing or tracking behavior.

On About, move a mouse across the dark Contact panel. Twelve reusable tiles on a 14 px grid fade over 420 ms. The MAK colors and diagonal spacing of the existing layout stay intact. The normal cursor, header underline, portrait and project pages remain unchanged. No idle animation loop.

The eight-page static build passed. From experiments/bonyanx-annotation run node tools/check-contact-pixels.mjs after building. Local Chromium passed entry, fade, exit, unchanged panel geometry, live reduced motion, forced colors and an emulated phone trial tap without opening LinkedIn. No reader or physical device testing. Review whether this quiet ending draws attention away from the link before publication.
