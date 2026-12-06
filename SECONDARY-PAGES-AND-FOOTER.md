# PLYAZ secondary pages and footer

Design review of the local Next.js preview at 1440 and 390 px. The supplied **PLYAZ Brand Guidelines**, **Typography** and official asset pack govern this proposal. See [DESIGN.md](DESIGN.md) for the current system.

## The visual idea

Home shows one match from six points of view. The Guide explains what happens to the footage, the conversation and the money. Clubs shows how a team would use those tools over a week. Give each page one expression of that idea through its photography, copy and next action.

Use General Sans 700 for display, 500 for interface and 400 at 16 px / 24 px for reading. Use Playfair Display 700 italic for a meaningful phrase. Keep canvas white for reading, obsidian for full-width visual moments and charcoal for secondary dark surfaces. Use the supplied lockup and mark. The exact 135° amber-to-orange gradient from #FFA132 to #FF4D00 belongs on the main action or an editorial accent. Use square image frames, thin rules and pill-shaped buttons. Build from a shared 4/8/16/24/32/48/64 px spacing scale with larger fluid spacing between sections. Cut decorative labels and generic claims. Keep useful labels such as “Example vacancy”, prices and statuses.

## How PLYAZ works

The hero reads well but leads into rows of disclosures before visitors see the product. Keep the guide fast to scan and make one product sequence the visual centerpiece.

1. **Opening spread.** Keep “How PLYAZ works.” Put a small approved product capture opposite the headline on desktop. A posted clip with a timestamp or an invitation with an attachment provides immediate context. Use a tight crop and one shallow ~450 ms reveal. On phones, keep the five section links immediately after the intro and place the capture in Features. The heading, body and section links render immediately.
2. **Roles.** Give each of the six rows a visible outcome beside the role name. For Scout, use “Find players, watch their footage and get in touch.” Open the row to show actions, earnings or spending, how to start and one role-specific next step. Keep guide hashes stable and bring the target below both sticky bars. Give long role labels and focus outlines room at 320 px.
3. **Features.** Make **“From a clip to a conversation”** the product story. Reuse Coverflow with three direct selectors, **Feed**, **Messages** and **Wallet**. Use real approved captures or clearly labelled examples. Show a clip in the feed, a scout’s message with an attachment, and a funded milestone reaching the wallet. State what happens under each frame in one sentence. Use a 300–420 ms change on wider screens. Mobile gets the same content in a native swipe rail with buttons and a visible next-card edge. Keep the written launch inventory, including search, account setup, notifications, referrals and payouts.
4. **Plans and fees.** All five plan names and prices remain visible. Keep Creator Premium’s 7-day trial beside €29/month. Put Club Starter and Growth next to each other. Above the fee disclosures, show two quick answers. A fan message to an athlete or club costs **1 PLY**. A fan message to an agent, scout or ambassador costs **2 PLY**. Keep PLY and euros visually distinct. All numerical values stay still and are drawn from the existing catalogue.
5. **Account help and exit.** Group frequently asked questions by payments, account access and availability. Keep the support link close to the last question. Give the page one closing **Join PLYAZ** action with **Compare plans** beside it. Role-specific actions stay inside their relevant rows.

**Task test.** A participant can find the price of messaging a scout and compare club plans without creating an account. Measure deep-link use, signup handoffs and successful task completion. Confirm the app completion event before reporting signup conversion.

## Clubs & partners

The page states the offer clearly. The intro, slider and plan comparison need to tell a more connected story for the person running a club.

1. **Opening spread.** Keep “Run your club on PLYAZ.” Pair it with one approved touchline photograph that looks like the football this page serves. Keep **Join as a club**, **Compare club plans** and “Club Starter is free” in the opening composition. A 4–6% camera move gives the wide frame depth. Use a phone-specific crop with the copy on white.
2. **Three jobs in one week.** Keep the manual Parallax Strip Slider. Add named scene controls for **Post a vacancy**, **Contact a player** and **Fund an away game**. Pair the photographs with a readable example outside the frame. Use a left-back vacancy, a training invite and an away-travel milestone. Give the four-strip changeover ~420 ms and use a direct cut under reduced motion. The caption and controls hold position.
3. **The decision.** Compare Starter and Growth using identical rows for price, campaign cap, campaign fee and message credits. Starter is free with a €15,000 campaign cap and 10% fee. Growth is €59/month with a €150,000 cap and 7.5% fee. Stack on mobile with the same row labels in the same order. Put **Start with Club Starter** directly below and verify the actual signup handoff before promising a preselected plan.
4. **Evidence.** Give one slot to a named club story when approved. Ask for a consented photograph, a concrete problem and a verifiable result. In the meantime, use the labelled product example. Put the existing partner logos beside the partnership invitation and verify permission and usage.
5. **Partners.** Use a separate invitation for academies, education providers and community organisations. Use **Talk to partnerships** and name the email handoff. A photo can open through a shallow reveal once as this section arrives. Club signup remains the primary route action.

**Task test.** A club secretary can tell plans apart, start signup and find the partnership contact. Measure club signup handoffs separately from partnership inquiries.

## Footer

Every route currently ends with a small wordmark and nearly identical lists. The links work. The final screen should give the visitor one reason to act and one unmistakable PLYAZ frame.

| Option | Treatment | Where it fits |
| --- | --- | --- |
| **The final frame** | A route-specific closing action followed by an oversized official white lockup on obsidian | Recommended across all marketing pages |
| **One last photograph** | Full-width closing pitch image with a single action | Already a natural fit for Home’s floodlight sequence |
| **A directory of actions** | Framed shortcuts to signup, campaigns and the guide | Useful in support or the menu, where visitors expect several choices |

Build **The final frame** in two zones. The lead-in belongs to the route. The dark utility footer is shared.

| Route | Closing line | Primary action | Secondary action |
| --- | --- | --- | --- |
| Home | “See who’s playing next.” | Browse campaigns | Join PLYAZ |
| Guide | “Ready to get started?” | Join PLYAZ | Compare plans |
| Clubs | “Give your club a place to start.” | Start with Club Starter | Talk to partnerships |

On Home, take the CTA from the existing floodlight close and lead straight into the footer. On Guide and Clubs, use an obsidian lead-in with the closing line and two links. Set the official white wordmark across the editorial grid at its original aspect ratio. Try one thin line inspired by pitch markings that draws when the wordmark arrives. Home already has the floodlights, so let its lockup be a still. The mark should look composed without any animation.

Below a hairline, group links under **Explore**, **Support** and **Community**. Use readable social labels, keep Terms, Privacy and Cookies visible, and place “Back to top” at the edge only if testing shows it helps. On a phone, stack the heading and action, then the large lockup and link groups. Keep support and legal accessible without opening a drawer. The shared footer should render on the server so its links work immediately.

## Other public surfaces

- **Insights and articles.** Keep the existing redirects and slugs. Add an “Academy release” footer link if an approved destination collects those essays. A first-party editorial index is a separate publishing decision.
- **404.** Keep the dusk pitch and two recovery links. Use the same type scale and image framing as the rest of the site with the message and links available from first paint.
- **Legal, signup and campaigns.** Use direct links to the existing destinations. Verify role or plan preselection before promising it. Use the approved app attribution path for measurement.

## Build order and review

1. **Prototype the Clubs closing frame and shared footer.** Review the desktop and 390 px stills alongside the scroll. Confirm that the main action stands out and support and legal are easy to find.
2. **Build the Guide’s product viewer and role roster.** Use the launch catalogue and approved captures. Check direct role, plan and fee links before adding motion.
3. **Refine the club scenes and comparison.** Test the vacancy, contact and funding sequence. Add a named club’s story when the evidence is ready.
4. **Test and measure.** Check 320, 390, 768 and 1440 px, short landscape, actual iOS Safari and Android Chrome, keyboard, reduced motion and no JavaScript. Check sticky offsets, visible focus, gallery controls and app handoffs.

Review each route through **design, usability, creativity and content**. Capture the opening, an intermediate frame and the closing still. Test whether a new visitor can explain how a clip leads to a conversation, a fan can find a fee, and a club can choose a plan. Record failure points and signup handoffs alongside the design review. Keep the masthead and logo transition shared, use the existing GSAP or native animation, and lazy-load each enhancement near its section. Compare mobile transfer and Core Web Vitals with the current preview. Field targets are p75 LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 when real-user data is available. [Awwwards mobile evaluation criteria](https://www.awwwards.com/mobile-excellence-guidelines.pdf)
