# PLYAZ immersive hero and mobile review

Reviewed the running production preview at commit af7c1c4. The visual proposal follows the supplied PLYAZ Brand Guidelines, Typography PDF, official asset pack and [DESIGN.md](DESIGN.md). The findings below describe that baseline. The implemented behavior is recorded in [DESIGN.md](DESIGN.md).

## What the hero is missing

The black poster has a clear headline, visible CTAs and a recognisable player. Its movement is hard to notice because the small camera push and clip both stay inside the same square. The orange pitch arc has no relationship to the next scene. On a 320 × 568 phone the actions appear by 429 px, but the photograph starts at about 448 px. The player and ball fit their frame, yet the ball is below the initial screen. That is a composition issue, distinct from clipping. The two-column desktop poster and small feed link work as a hierarchy. The missing ingredient is one visible change that ties football to what someone can do on PLYAZ.

## What to take from the references

- **Podium.** The site credits San Rita and puts its sports production first. In my desktop browser capture the opening still showed a sparse dot and progress screen, so I’m drawing from its framing and economy rather than claiming an exact teardown of the loaded animation. Give PLYAZ one recognisable opening mark that becomes part of the first image. Let it share a short beat with the hero and keep the copy available. [Podium](https://podium.global/) · [San Rita](https://sanrita.ca/en)
- **Nick Ho.** The monochrome race portrait has a foreground driver, another plane of vehicle imagery and a large number that reads at a glance. Its depth imagery gives the composition a real sense of place. Use that separation with the PLYAZ footballer, a pitch and one thin line. The static first frame should still be a strong poster. [Nick Ho Motorsports](https://nickho-motorsports.nl/)

## Recommended direction — Across the touchline

A touchline starts as one orange rule. It opens a window from the intact player into the pitch, then aligns with the existing labelled match post. The shot gets wider while the meaning gets more specific. Someone should understand that a moment on the pitch can become footage another person sees on PLYAZ.

| Beat | Desktop | Phone |
| --- | --- | --- |
| **First paint** | Preserve the headline and CTA group on a stable obsidian reading plane. Give the intact footballer more of the frame and give the orange line a defined edge to start from. | Compose the headline in three deliberate lines and bring a dedicated portrait crop up beside or immediately below it. At 320 × 568, target visible face, ball and the primary action within the first screen. Keep the secondary action reachable in normal flow. |
| **First movement** | Across the first 30–40% of a viewport, open a sharp frame on the right and move foreground, athlete and background at slightly different speeds. Suggested movement is 10–18 px for the foreground line, 18–32 px for the background and a 1.03 scale ceiling for the player. Keep the pose intact. | One edge reveal and a shallow 6–10 px movement. Choose an art-directed crop with padding through the entire motion. Native touch scrolling controls the effect. |
| **Handoff** | The orange line reaches the lower edge where the image and the compact “Saturday’s match clip” link share an alignment. Briefly connect the rounded football motion with the straight frame edge. Keep the post link in flow while the visual aligns. | Leave the match example as a small, readable link. A brief reveal signals that it is part of the same story. |
| **Release** | The hero releases before the Word Drum. Wheel and trackpad can move forward or back without a pin or a lock. | The entire compact hero and link can be read at once with reduced motion. The six-role story still works with a native rail. |

**Implementation.** Use the existing lazy GSAP ScrollTrigger timeline. Apply transforms and a simple frame mask to isolated visual layers. Keep the headline, navigation and actions in DOM flow. Set the outer stage dimensions first and use a responsive image for the poster. Give the ball and head a protected margin in every sampled frame. Preserve the current frame-local entrance, with the first-visit line ending at the starting point of the hero reveal. If the script or image arrives late, the same still reads immediately. Use the official logo untouched. Defer any supporting pitch photograph behind the poster. A CSS/HTML prototype is enough to validate the composition and motion.

**Asset-dependent alternatives.** If there is approved footage, test a genuine 2–3 second play ending in the post’s poster, with a visible play or replay control. If there are three stills from the same sequence, try a contact-sheet direction with one image taking over as the match begins. The recommended static-plus-depth version works with the existing artwork and should be the first prototype.

## Mobile findings

Viewport checks in Chrome at 320 × 568, 390 × 844, 430 × 932, 768 × 1024 and 844 × 390. Touch was emulated. I checked the desktop composition separately when reviewing the references. No horizontal page overflow was detected on Home, Guide, Plans & Fees, Clubs or the 404 at the five test sizes. Automated axe WCAG checks returned zero violations in the four marketing pages scanned. These are browser and automated checks. Native iOS Safari and a physical Android device remain unverified.

| Route or component | Observed | Recommended adjustment |
| --- | --- | --- |
| **Home** | The hero image stayed within its frame. Both hero actions were above the bottom of all tested viewports. At 320 × 568, the image starts low enough that the initial screenshot only shows the upper part of the athlete. | Recompose the short-phone hero before adding the deeper reveal. Check face, ball and button in the first frame and at several scroll positions. |
| **Mobile Word Drum** | All six roles fit at 320 px. The CTA had at least 48 px of clearance above the picker. The picker jumped to Scout, then the Guide opened the right role. | Keep the one-title, one-caption, one-action rule. Avoid adding a product card back into this stage. |
| **Guide** | The Scout disclosure opened and landed 9–18 px below the sticky navigation in the tested sizes. The phone product viewer accepted direct Wallet selection. | Keep the anchor offset in a shared token when changing the masthead. Test each pricing and role link again after any layout change. |
| **Plans & Fees** | The fan-messaging link landed 4–12 px below the masthead. At 320 px, longer row labels wrap and the PLY amounts remain readable. The top of a deep-linked screen can show a thin sliver of the preceding dark rate boxes. | Add breathing room around the fee target. Keep values aligned and still, and test reminders for PLY versus euros. |
| **Clubs & partners** | The in-page “Compare club plans” link worked. A direct load of /partners#club-plans with reduced motion reproduced a missed landing at 390 and 768 px. At 390 px the target was 823 px above the viewport after settling. The section swaps a taller server-rendered fallback for the interactive scene during hydration, which is consistent with the jump. | **P1.** Reserve a stable block at hydration and preserve the anchor after the scene lays out. Verify direct loads and clicks at all widths with motion enabled and reduced. |
| **404** | Real 404 response, both recovery actions visible, no sideways overflow. At 320 px the photo ends around 370 px and leaves a large white area under it. | Extend the dark background through the short recovery screen, keeping both actions above the fold. |
| **Footer and redirects** | The official wide lockup and link groups fit. The footer link labels use short text rows. Insights hands off to the app blog. | Give mobile footer links larger hit areas. Retain direct legal and Insights handoffs. This review covers the local marketing pages and their destinations, not the app screens after redirect. |

## Brand checks

- The dark and light PNG lockups and favicon match the supplied files byte for byte. The four main headings use General Sans 700 with Playfair Display on the accent and the exact 135° #FFA132 to #FF4D00 gradient.
- The display tracking has drifted. Home renders at −0.045em, Guide at −0.063em, Pricing at −0.055em and Clubs at −0.045em. The documented hero value is −0.03em. Establish one display tracking token, then optically adjust the sizes where a heading genuinely needs it. Check 320 px line breaks before making the values uniform.
- The inner closing panels deliberately use solid flame ink for the Playfair accent, and the 404 uses a 650 heading. Record the solid orange as the contrast-safe variant or reserve the italic gradient for the larger display moments. Bring the 404 heading into the common display weight if the typography is standardised. Replace the standalone hero charcoal value with a named surface token.
- Keep the large official footer lockup, black/white treatment, brand gradient and pill actions. Larger mobile link hit areas can be added within that system.

## Order of work and approval points

1. Resolve the Clubs deep-link jump first. Verify the user lands shortly below the masthead at 390 and 768 px with reduced motion.
2. Review the new hero still at 1440, 390 and 320 px. Approve the full first frame and the image-to-post alignment before building the animation.
3. Add the short depth reveal and compare gesture recordings forward and backward. Check scroll states at 0%, 25%, 50%, 75% and 100% and verify the minimum margin around face and ball.
4. Unify display tracking and mobile footer target sizes. Validate every route on actual iOS Safari and Android Chrome before release. Measure load and responsiveness against the current preview and keep signup and role actions available from the beginning.
