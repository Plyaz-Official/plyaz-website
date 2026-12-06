# PLYAZ experience direction

This is the original concept brief. For the current six-chapter drum, official logo assets and route choreography, see [DESIGN.md](DESIGN.md).

## The idea

**One match, six ways in.** The same match continues after the final whistle. A player shares a clip, a scout follows up and a fan helps fund the trip to a trial. Clubs, agents and ambassadors can see where they fit in that same football ecosystem.

The strongest frame is the moving Word Drum stopped on **Scout**, with the match image, the example invitation and the next action aligned. The first impression should feel like arriving pitchside. Frames open, the word rolls into view, and the play carries through to the next page.

| Direction considered | Signature | Why |
| --- | --- | --- |
| One match, six ways in | The same play changes meaning as the visitor chooses a role | The concept depends on PLYAZ connecting footage, contact and funding. Strongest fit. |
| After the whistle | A matchday timeline from full time to the next trial | Strong editorial angle. Gives clubs and ambassadors fewer natural entry points. |
| The football contact sheet | An interactive grid of portraits and product examples | Easy to build and browse. A weaker first interaction and less specific to PLYAZ. |

## Reference decisions

- **Day One Run** gives the visitor an upcoming run and a city alongside the editorial story. Give PLYAZ equally concrete actions. Lead with football photography, then show a vacancy, match clip or milestone someone can recognise. [Day One Run](https://day1-run.webflow.io/)
- **The Studio by Julie Granger** places a centered mark between grouped navigation and account actions, with the primary action easy to find over imagery. Reuse the sense of balance and the clear action hierarchy. [The Studio by Julie Granger](https://thestudiobyjuliegranger.com/)
- **Nick Ho** uses depth imagery and a chaptered career sequence. Take the camera treatment and changes in photographic scale for the hero and match story. [Nick Ho Motorsports](https://nickho-motorsports.nl/)
- **Brodie** asks a short question, then gives teams and individual players obvious action paths. Use that choice architecture for the Word Drum. [Brodie registration](https://athletes.brodierec.com/registrations/new)

## Home

1. **Hero.** The cutout breaks up when the separate boot and ball move. Restore the complete photograph and keep “The journey is still in play.” Use the BhuJoy editorial hero’s framed-image composition and a short push into the photograph as the frame opens. Keep the headline and both actions available from first paint. On a phone, crop a dedicated portrait frame around the face, planted foot and ball. The first downward gesture should reveal the next section naturally. If original match footage becomes available, test a single authentic touch or volley within that frame. Build the first pass with the existing still.
2. **Word Drum.** Merge “One Saturday, three perspectives” and the separate role selector. Ask “Where do you fit in football?” Keep the player, scout and fan as the three beats in the shared match story. Offer all six choices at all times. Changing the active word updates the photograph, one role benefit and one action. Fan goes to campaigns, Athlete to the athlete entry, Club to the clubs page, and Agent, Scout and Ambassador to their guide entries. “Join PLYAZ” remains available in the masthead. An active scroll chapter previews a role. Selecting a role or following its link is a deliberate action.
3. **How PLYAZ works.** Keep the dark filmstrip for the four tasks. Lead each frame with a real capture where approved, or an openly labelled example. Show a profile, a clip in the feed, a message with an attachment and a funded milestone. Keep the full text in the DOM and make each frame link to the relevant guide entry. Give phones a native swipe rail with a visible next frame and buttons.
4. **What it costs.** Keep the readable three-row structure. Show “Free,” “€29/month” and “1 PLY” in aligned type. Keep the seven-day trial beside the price and send each row straight to its fee or plan.
5. **Floodlights.** Keep the current expanding pitch as the closing image. Let the previous section’s stillness give it room. Keep “Browse campaigns” and “Join PLYAZ” visible while the image opens.

For the drum, desktop scroll moves through only the three story beats, then releases. Six choice buttons work independently of scrolling. On mobile the choice list, current photograph and action fit together, with native swipe as a shortcut. Preserve role hash URLs and restore the selected role on Back. The hub should also work as an ordinary six-link selector with motion disabled.

## Masthead and full-cover transitions

Use Silva Studio’s actual **StudioNav** and **StudioNavLinks** as the structural reference. Put the PLYAZ wordmark left, a truly centered obsidian link capsule in the middle and **Join PLYAZ** right. Animate one active marker between live route positions. Set it in the existing PLYAZ amber-to-orange gradient with dark text. On phones, keep the wordmark and primary action in the top row and open a full-height paper menu from the menu button. “Plans & fees” remains one tap away once the menu is open. The menu restores focus and closes on Escape, selection or route change. Use the centered layout from Julie Granger and the moving marker from Silva Studio. [StudioNav](</Users/bhujoy/Documents/ChatGPT/Studio/components/studio/StudioNav.tsx>) · [StudioNavLinks](</Users/bhujoy/Documents/ChatGPT/Studio/components/studio/StudioNavLinks.tsx>)

For Home, Guide and Clubs, use a **full-screen match cut**. Three vertical panels close in roughly 180–240 ms. At cover, show the destination title once. Open onto the destination in roughly 260–340 ms, timed to the image frame where there is one. The total motion target is about half a second. A slow route gets a brief cover, then releases to the route’s loading state. Clean up on interrupted navigation and restore the destination’s focus and scroll. Hash links, external app handoffs, new tabs, Back/Forward and reduced-motion visits use normal navigation. Opening the menu and choosing a route run as one sequence.

## Other routes and handoffs

| Route | Current issue | Direction |
| --- | --- | --- |
| **Guide** | The opening gallery repeats the homepage story and pushes section navigation down the page. | Put Roles, Features, Plans, Fees and FAQ within reach at the top. Move Coverflow down to Features and use approved screenshots of the feed, message attachments and wallet. Keep prices and key plan benefits visible. Direct links open a disclosure and bring its heading into view below the sticky header. |
| **Clubs & partners** | Club tasks are specific, but partnership intent and the club’s next step compete. | Use “Run your club on PLYAZ.” Lead with vacancy, player contact and team funding. Keep the manual Parallax Strip Slider and show each action outside the moving photo. Put Starter and Growth caps and fees together. Close with a separate partnerships contact block and approved logos. |
| **Insights and articles** | These links move to the PLYAZ app. The public site lacks a curated entry to its essays. | Keep existing routes stable. If editorial becomes a homepage priority again, add a plain footer or menu link to the academy-release essays. Preserve author, date and direct article links. A first-party index is a separate publishing decision. |
| **Signup, campaigns and legal** | They already have established destinations outside the marketing shell. | Give the role or campaign context before departure. Use real links to the existing destinations and instant legal handoffs. |
| **404** | A generic error misses the rest of the site’s visual language. | A still pitch at dusk, “This page has moved,” and two routes back into the experience. |

## Build order and review

1. Compare a still hero and a framed camera move at 1440 and 390 px. Approve the mobile photo crop and the four storyboard frames before tuning motion.
2. Build the shared Word Drum choice state and StudioNav-inspired masthead. Test mouse, keyboard, touch, direct role links and Back before adding the full-cover transition.
3. Put product captures into the filmstrip, guide carousel and club slider. Then connect the internal routes through the same transition.

Keep Next.js, General Sans, Playfair Display Bold Italic, editorial paper and the exact 135° marketing gradient from #FFA132 to #FF4D00. Reuse the Word Drum, Coverflow and Parallax Strip Slider already in the registry at local commit `4b9b877`. Use the BhuJoy editorial hero as a framing reference. Keep FloatingDock and DualitySplit out of the first prototype because their interaction would duplicate navigation and role selection.

Review against the Awwwards skill’s four criteria. **Design:** every paused frame looks composed. **Usability:** someone new can choose their role and reach its next action without help, including at 320 px and with reduced motion. **Creativity:** they remember how the same match connected a player, scout and fan. **Content:** each still and product state supports a specific launch capability. Test real iOS Safari and Android Chrome before sign-off. Target p75 LCP within 2.5 seconds, CLS below 0.1 and zero serious or critical axe findings. Check navigation cancellation, keyboard focus, filmstrip scroll and app handoffs in the production build.
