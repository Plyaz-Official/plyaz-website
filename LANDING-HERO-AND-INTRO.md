# PLYAZ landing page, hero and preloader

Proposed next pass for the existing Next.js landing page. It uses the supplied official mark and lockups, General Sans, Playfair Display Bold Italic, canvas white, obsidian and the exact PLYAZ gradient. See [DESIGN.md](DESIGN.md) for the current system.

## What the current flow asks visitors to do

Home runs **Hero → six-role Word Drum → product filmstrip → What it costs → Floodlights → Footer**. The hero has a recognisable silhouette and visible actions. The Drum is the signature interaction and gives each visitor a route into PLYAZ. The gap is between those sections. A new visitor is asked where they fit before they see what they’re joining. Immediately after six chapters, a second scroll-driven sequence repeats some of the match story. Pricing and the final action arrive after both.

| Visitor | Main question | Short path |
| --- | --- | --- |
| New visitor | What is PLYAZ? | Hero → one product example → Guide if they want detail |
| Player | What happens when I share footage? | Find your role → Athlete → athlete guide or signup |
| Scout | Can I find and contact a player? | Scout → example invitation → Scout guide; fees available from the masthead |
| Fan | Who can I follow or back? | Fan → Browse campaigns, with the same action at the floodlight close |
| Club organiser | What can my club start with? | Clubs & partners in the masthead or the Club chapter |
| Price checker | What does this cost? | Plans & Fees in the masthead; home price links go to exact answers |

Keep these entry points available without completing the scroll. All six role choices remain visible and addressable. The Drum releases after Ambassador. Retain the main-content skip link for keyboard navigation.

## Three hero directions

| Direction | Standing frame | Motion and requirements |
| --- | --- | --- |
| **From the pitch to PLYAZ** | The original footballer in a large match-poster frame. At the frame’s edge, the same match becomes a labelled post. | The crop opens and the post comes into view as the visitor scrolls. Connects the photograph to the product before the Drum. Recommended and buildable with current assets. |
| **The contact sheet** | Three frames from one match surround the lead photograph. The headline sits on white beside them. | The frames gather into the lead image on entry and pull apart slightly on scroll. Needs three related, rights-cleared photographs. |
| **One real touch** | A genuine, short clip in a shallow frame with the headline and CTA beside it. | A real touch or pass runs for two to three seconds, with an intact poster as the opener and fallback. Needs approved footage and a mobile encoding test. |

### Recommended storyboard

Keep “The journey is still in play.” and “Share match footage, find players and fund the next game.” Place **Join PLYAZ** and **Find your role** directly below. Animate framing, depth and the handoff to the product.

1. **At rest.** The headline, athlete and ball are in view. Use the outlined “In play” once behind the photo, aligned to the editorial grid. Leave clean space around the headline. The image has reserved dimensions and the links work from first paint.
2. **First scroll.** Over roughly the first third of a viewport, the sharp-corner crop opens a few percent and the image moves 12–24 px. Use the existing GSAP ScrollTrigger lifecycle and a modest scrub. The photo stays intact and the section scrolls in normal flow. Reverse the reveal cleanly on upward scroll.
3. **Product handoff.** The following block shows one clearly labelled **Example post**. On desktop, align one edge of the hero frame with the post image and use a small crop and translate to carry the eye across. The post occupies its own space in the page. Link **See how it works** directly to the Guide’s example. Use related imagery if an exact matching shot is unavailable and describe it as an example.
4. **Role story.** Give the visitor a short white interval to read the post. Then let the existing obsidian Word Drum and its large role names take over.

On phones, the handoff is a simple clip reveal in the next block. Keep the headline, face, ball and main action readable in portrait. In landscape and short viewports, let content use its natural height. Reduced motion and no JavaScript show the same intact hero and product example in reading order. If the image fails, the explanation and links still work.

## Preloader

**Pitch line into poster.** A fine orange rule runs along the edge of the hero frame. The official white wordmark resolves briefly inside an obsidian strip. The strip moves along the same axis to reveal the poster. The first and final frames share alignment. The existing internal-route wordmark zoom remains a separate interaction.

| Window | Motion |
| --- | --- |
| 0–140 ms | Draw the orange rule from the frame edge. The hero copy and actions are already visible. |
| 120–340 ms | Resolve the lockup inside the strip using the supplied asset. |
| 320–620 ms | Clip the strip away with the house exponential-out ease and reveal the settled athlete. |

Treat this as a first-visit, home-only entrance that can cover the image frame while the poster arrives. Play it only if enhancement is ready early and the visitor is still at the top. Do not invent a percentage, impose a wait, block links, lock scroll or wait for fonts. Hard-cap the decorative cover at 700 ms and dismiss it on input. Skip it on repeat visits, Back/Forward, deep links, reduced motion and no JavaScript. On phones, use a roughly 300 ms edge reveal. The mark is decorative for assistive technology and real text stays in the page.

The simpler option is the orange rule alone. A full-bleed film leader makes sense only if original footage ships and the mobile load test passes.

## Recommended home sequence

| Order | Section | Job |
| --- | --- | --- |
| 1 | **Hero** | Explain what PLYAZ does and show two clear paths. |
| 2 | **One clip in the feed** | Show one piece of product evidence and link to the Guide. Keep this to one labelled example. |
| 3 | **Where do you fit in football?** | Keep the six-role Drum. Each role gets a benefit and a direct action. |
| 4 | **What happens next** | Test a compact two-frame edit of the conversation and funded milestone. The complete viewer remains available in the Guide. |
| 5 | **What it costs** | Keep the three practical launch facts and links to exact plans and fees. The prices stay still. |
| 6 | **See who’s playing next** | Keep the floodlight close, Browse campaigns and Join PLYAZ. Finish with the shared official lockup and footer. |

Prototype the compact follow-up against the current pinned filmstrip before replacing it. The intended finished rhythm has one long scroll sequence, the Drum, with short reading pauses before and after it.

## Implementation and review

1. **Review stills first.** Compare the current hero, the recommended match poster and a contact sheet at 1440 and 390 px. Read the headline and controls before adding movement.
2. **Build the hero handoff.** Use the existing lazy GSAP/ScrollTrigger code. Use CSS or Web Animations for the early entrance so first paint doesn’t wait on GSAP. Add Framer Motion only if a chosen studio component calls for it. Keep one responsive priority photo and lazy-load everything below.
3. **Test product tasks.** Ask a new visitor to explain PLYAZ after one screen. Ask a player to find their role, a fan to reach a campaign and a price checker to find the scout messaging fee. Compare against the current page. Record where people hesitate or take a wrong turn.
4. **Test the entrance and section order.** Check first visit, repeat, deep links, Back, slow image, fast scroll, no JavaScript and reduced motion. Review 320/390/768/1440 px, short landscape, keyboard and real iOS Safari and Android Chrome. Confirm all six Drum chapters work forward and backward.
5. **Measure before release.** Compare cold and cached mobile LCP and bytes against the current preview. The entrance should add no measurable delay to the heading or first actionable link. Review the opening still, product handoff and closing still together under the Awwwards design, usability, creativity and content criteria.
