# PLYAZ hero, guide and pricing

Proposed design pass based on the current local preview at 1440 and 390 px. The supplied PLYAZ brand and typography guidelines and [DESIGN.md](DESIGN.md) still govern colour, spacing, typography and official logo use. This is a plan for review.

## What the current pages tell visitors

The homepage has a recognisable silhouette, an expressive headline and the outlined “In play” layer. On desktop, the explanation and actions sit a long way below the headline. On mobile, the headline and footballer land first, so the product definition can arrive later than the visitor’s first decision. In the Guide, the example match clip provides context above the fold, then the Roles disclosures separate it from the full product sequence. “Plans & fees” currently opens the Plans anchor within the Guide. Club Starter and Club Growth are next to each other, but visitors must open both to compare caps and fees.

## Hero

**Recommended composition: the match poster.** Keep the official athlete cutout and the opening line **“The journey is still in play.”** Move the product definition and actions into the same reading block as the headline. Reserve the right side for the athlete in a large, sharp-cornered photo frame. Use the outlined word once behind that frame. Keep the left reading block clear of the ball and the athlete’s arms. The shirt, face and ball should be recognisable from a screenshot.

- **Copy below the headline:** “Share match footage, find players and fund the next game.” This gives people three ways to recognise what the platform does. Use **Join PLYAZ** and **Find your role** as the two actions. Keep campaign discovery in the Word Drum and the closing scene.
- **Desktop:** Put headline, one sentence and actions on the same columns. Start the text block higher than the image midpoint. Leave a clear vertical edge to guide the eye into “Where do you fit in football?”
- **Phone:** Set a dedicated crop and compose at 390 and 320 px. Make headline, product definition and primary action fit in the first viewport on a common portrait phone. At short heights, prioritise reading order and allow overflow naturally. Let the athlete overlap the open right side of the headline area only where it leaves letters legible. Keep the face and ball within the crop. Place the role link beside the main action if the labels fit comfortably, otherwise stack the links.
- **Motion:** Begin with the complete photograph and real text already visible. On desktop, the photo frame opens a few percent as the image moves 3–5%. Begin after native scroll starts, complete before the role heading enters, and reverse cleanly. On touch, use a shorter translate or clip movement from the same intact still. Under reduced motion or no JavaScript, present the composed image directly. Use the short logo transition only on route changes.
- **Asset alternative:** If original PLYAZ pitch footage becomes available, test a real 2–3 second post-contact shot within the same frame. Compare it with the still first. The still is the working default and remains the poster and reduced-motion version.

The design review should compare the current poster, this tighter composition and one photo-first study. Choose the best standing frame at phone and desktop before tuning scroll.

## How it works

Make the Guide answer two questions in order. “What happens on PLYAZ?” and “What can I do here?” Connect the opening example to the selected product view and then the next action.

| Section | Proposed change |
| --- | --- |
| Opening | Keep the short title and jump links. Use one labeled match clip in the desktop right column with a real **See how the clip leads to a conversation** link to the product example. On phone, render the jump links first and let that example open the product sequence. |
| Product sequence | Put a clear anchor on **From a clip to a conversation**. Reuse the existing Feed, Messages and Wallet controls. Use the same clip, training invite and travel milestone across the three frames. Show a concise caption and one useful detail per frame. Desktop Coverflow stays manual, phone uses native swipe with visible labeled buttons, and reduced motion uses a static or native rail. |
| Roles | Keep all six outcomes visible. Surface what happens after opening a role in the first sentence, then action, earnings or spending, and how to start. Preserve all role hashes and keep selected headings below both bars. The masthead and section tracker should show different kinds of state. The masthead marks the page, while the section index marks the current chapter. |
| Plans & fees | Keep short, server-rendered summaries and links in the Guide so existing bookmarks and route journeys work. Send full comparisons to the dedicated pricing destination. |
| Help and close | Keep account recovery, payment disputes and availability easy to find. Retain the current final frame, with Join and Compare plans. Use the closing action to answer what the user can do next rather than repeating the product introduction. |

Use a once-only heading reveal as the reader enters each main section. The product viewer is the page’s main movement. Prices, disclosure content and navigation stay steady while people read.

## Plans & fees

**Recommendation:** Give the existing navigation label a dedicated page at **/plans-and-fees**. Keep both tasks on that page. Add direct links to **#plans** and **#fees**, retain all existing Guide anchors, and route homepage pricing links to the exact plan or rate. Use the same typed catalogue on Home, Guide, Clubs and Pricing, so a change to a fee edits one source. Use the established internal route animation for full route opens. Same-page anchor navigation stays immediate.

### Opening and comparison

Use an editorial white frame with the title **“Plans & fees”**, a short explanation and two action links, **Compare plans** and **See transaction fees**. The first screen should show real values, with no evidence-light badges or special offers. Price rows and trial details render in HTML.

- **Creator:** Creator Premium at €29/month. Keep the 7-day trial beside the price. Show the 7% free-plan creator cut and 3% Premium creator cut in context, with the availability of message credits stated clearly.
- **Clubs:** Compare Starter and Growth row by row. Free / €59 per month, €15,000 / €150,000 caps, and 10% / 7.5% campaign fees. Keep the monthly credits row and link back to the club example for visitors still exploring.
- **Professionals:** Show Agent Premium and Scout Premium with the €99/month facts and applicable message credits. A compact role selector can guide a visitor to a group. All five offerings must remain discoverable with JavaScript disabled.
- **Mobile:** Group plans by audience. Stack readable cards with the same rows in the same order. Keep club prices and fees comparable at 320 px. Avoid a forced horizontal scroll for the pricing itself.
- **CTA:** Name the next action and verify the app handoff. Use wording such as “Join as a club” only if the next screen can support that choice. State trial terms only when confirmed by product.

### Fees

1. **Messaging.** Put the two most useful answers in clear rows. A fan message to an athlete or club is **1 PLY**. A fan message to an agent, scout or ambassador is **2 PLY**. Show when messaging is free and the attachment-dependent rates in the expanded detail.
2. **Adding PLY.** Show the top-up fee and when GB VAT applies. Explain PLY as the in-app unit. Use euro symbols only for euro amounts. Keep any exchange assumptions out of public copy until supported.
3. **Earning and withdrawing.** Distinguish the creator platform cut, earn fee, and cash-out minimum and fee. Keep the refund, receipt and payout links nearby. Referral rates are a separate disclosure with the actual basis for each share.
4. **Finish with an answer.** Give a direct link to the matching Guide or support for users checking one rate. Close with the existing Final Frame system. The numbers stay still. Any movement is confined to the opening image frame or a short underline response.

## Site-wide polish and checks

- **Shared components.** Standardise page title spacing, active section links, CTA pairs, focus rings and price alignment. Use the official lockups, General Sans weights, Playfair Display Bold Italic and the exact PLYAZ gradient. Keep the page title hierarchy clear even on a browser without motion.
- **Navigation.** Use “How it works” for understanding and “Plans & fees” for deciding. Keep the logo route transition, centered masthead and current footer. Update the footer Explore links when the pricing route ships.
- **Story rhythm.** Keep home photography expansive, the Guide controlled and pricing quiet. Use actual footage or approved captures when available. Label designed examples. Product facts and links should remain in the page even if a media request fails.
- **Performance and accessibility.** Review at 320/390/768/1440 px, short landscape, keyboard, reduced motion and no JavaScript. Verify all role, plan and fee hashes, browser Back, and visible focus. Test real iOS Safari and Android Chrome before publishing. Keep the hero as a single responsive priority image and defer everything below the fold. Compare cold mobile LCP and transfer to the current build.
- **Conversion checks.** A new visitor should be able to explain PLYAZ after the first screen, find another role without losing their place, compare the two club campaign fees, and find the 2 PLY scout rate without signing up. Record where they hesitate. Measure outbound signup intent separately from completed signups if app reporting is available.

## Build and review order

1. Prototype the tighter hero at 1440 and 390 px. Approve the standing frames, then add the short reveal.
2. Build Pricing with static facts first, verify the source data and the signup handoff, then wire the masthead and preserve Guide anchors.
3. Refine the Guide flow through the existing viewer and role rows.
4. Review the three pages together with the same controls and footer treatment. Ship when both the product task checks and the motion/accessibility checks pass.
