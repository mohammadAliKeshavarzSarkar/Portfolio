# Phase 6 · Follow the case and return

[Download the journey study](MAK-journey.zip), extract all files together and open **Home.html**. This separate prototype uses the name-first opening and the scroll reveal as a working choice. The two reader-test packages retain their original conditions.

Try Work → BonyanX → Back. Then scroll down Home, select Decision and activate **Read the services detail**. The link opens the case at the question paired with that diagram. Browser Back should return to the passage you were reading. From the case footer, Contact goes directly to the invitation on About.

## Browser observations

The extracted bundle was served to headless Chromium with local request handling. At 1440, 390 and 320 CSS px, Work opened the case, Back returned to Work, and keyboard activation of the decision link focused the case heading. Back restored Home within three CSS px of the recorded positions (780, 425 and 481 px respectively). The Contact link focused the invitation heading. The three reading pages fit each width without horizontal overflow. The 390 px run used reduced motion.

## Remaining field checks

On a physical phone, follow the same sequence with touch and check that browser chrome resizing preserves the reading position. At 200% browser zoom, check whether the sticky header obscures a heading or focus outline. With a screen reader, check the link announcements and the reading order on arrival. Record device, browser, action, outcome and any retest after a fix.

The contact invitation awaits a public destination. The service example remains provisional pending individual credit and a shareable project crop. Reader comprehension remains open. [Reader pilot](../reader-study/README.md)

Run `python build.py` here to regenerate the offline ZIP from the Phase 4 bundle.
