# PLYAZ marketing design

The brand reference is [PLYAZ Design System](</Users/bhujoy/Projects/active/PLYAZ/brand/design-system.html>). The homepage combines the earlier football composition with Silva Studio’s motion components. The page-by-page rationale is in [Experience Direction](EXPERIENCE-DIRECTION.md).

## Typography and colour

Use locally served General Sans for marketing headlines, body, navigation and controls. Set the homepage hero in uppercase. Use −0.03em tracking for display titles through `--tracking-display`. The supplied Typography PDF specifies 700 for Bold, 500 for interface copy and 400 for body. Set body copy at 16 px with 1.5 line height. Use the official PNG lockups from the asset pack, dark on white and light on obsidian. The square brand mark is used for the favicon.

Set emotional accents in locally served Playfair Display **700 italic**. Clip the marketing gradient to the letterforms. Use the same gradient for primary actions, with dark text for contrast. Use white for navigation, panels and closing frames, with neutral hairline divisions. Current locations use an ink underline. On dark controls, use white and obsidian to show selection. The shared token is `--gradient-mkt`, a 135° gradient from amber (#FFA132 at 0%) to orange (#FF4D00 at 100%). Large marketing surfaces use obsidian (#000000) and white (#FFFFFF), with charcoal (#262626) where contrast calls for an intermediate layer. The home hero uses an obsidian and charcoal frame with a restrained warm edge light around the original footballer cutout. Maintain room around typography and pill-shaped actions.

The product design section of the reference defines Inter, Montserrat, JetBrains Mono and a purple-to-orange gradient for application screens. Marketing components use the marketing palette and type above.

## Composition and motion

- **Hero.** The first home visit briefly shows the official white wordmark on obsidian. The settled hero returns to “Keep football dreams alive” and the original PLYAZ footballer cutout. Oversized type sits behind the player in one obsidian frame, with a short platform description and two actions at the foot. The player shifts slightly on scroll and the page flows directly to the six-role story. The headline and actions are in the initial HTML and remain available without motion.
- **Role choice.** The Word Drum advances through Athlete, Scout, Fan, Club, Agent and Ambassador with native scroll in both directions. Six visible links jump to their exact chapter and preserve role hashes. On phones, the image and active title sit above one short caption and one action. A single role picker opens the six choices. Reduced motion, very short screens and no-JavaScript visitors use the native photo rail.
- **Landing story.** The hero leads directly into the six-role drum. The follow-up frames show the scout’s invitation and the funded travel milestone. The full product viewer lives in the Guide. Use approved product captures when available and label designed examples.
- **Masthead and transitions.** Use the centered official lockup, plainly grouped links and an outlined signup pill. Mobile opens a full-height white menu. An obsidian wipe carries the official white wordmark between Home, Guide and Clubs. Deep links, Back and reduced motion use standard navigation.
- **Floodlights.** Open a cropped window onto the pitch, expanding the photograph through the outlined headline. Keep both closing actions available.
- **Guide and partners.** Retain the product coverflow and manually controlled club photo strips. Guide section headings translate briefly as they enter the viewport. Club images open through a shallow frame reveal. Both use local, once-only scroll triggers and expose all text at rest.

Before changing or removing an established motion section, review the proposed change with the site owner. Check the hero at desktop and phone widths, direct role links, reverse scroll, keyboard focus and reduced motion. Initial HTML must contain the copy and actions. Animations should clean up on route departure and preference changes.

## Responsive motion and reading order

| Surface | Desktop and tablet | Phone | Reduced motion and short landscape |
| --- | --- | --- | --- |
| Home hero | Oversized headline behind the footballer cutout, with a shallow scroll depth shift | Headline, player and both actions in one portrait frame | Static composition and working links |
| Role story | Six native scroll chapters with an always-visible choice row | The same six chapters, with one active title, one caption and a collapsible role picker | Native photo rail with the same roles, examples and guide links |
| Match follow-up | Two follow-up cards share a row. | The follow-up cards stack. | Both examples sit in the natural reading order. |
| Guide | Section headings move 14 px once when they enter view. The product gallery follows the written features. | The section index stays within reach. Product examples use the native rail. | All sections and pricing remain readable from first paint |
| Clubs & partners | Intro, pricing and partner headings reveal on entry. The scene frame opens once before the manual photo strips. | Same scene and touch controls, with stacked club plans | Static photos, full text and real links |
| Navigation | Centered wordmark with thin underline states. Internal page changes use a brief wordmark zoom. | Centered wordmark, menu left, signup right. Menu opens onto a white sheet. | Native menu and immediate route changes |

The main content skip link remains available to keyboard users. Within the role story, regular scrolling advances and releases after Ambassador. Choosing a role jumps to its scroll position so the next gesture continues the sequence.

## Secondary pages and closing frame

The Guide opens with a typographic index and direct links to roles and pricing. The rotating product viewer uses named Feed, Messages and Wallet choices, with a native rail on phones. Roster outcomes, plan prices and message rates are readable without expanding details.

Clubs combines one pitch photograph, a three-scene strip reveal and a side-by-side plan comparison. Examples are labelled until approved captures and club stories are supplied. Reserve the same scene height before and after hydration so direct links to club plans remain in view. With JavaScript disabled, the remaining scenes are readable below the first example.

Home’s existing floodlight scene handles its final action. Guide, Clubs and Pricing close with a compact paper panel and route-specific actions. Every marketing page then ends on the official white lockup above Explore, Support, Community and legal links. The wordmark is a static image with a reserved aspect ratio. Footer and legal links have 44 px minimum targets on mobile. See [Secondary pages and footer](SECONDARY-PAGES-AND-FOOTER.md) for the design review and conversion checks.

## Pricing

The main Plans & Fees link goes to /plans-and-fees. Prices and terms render as static text from the launch catalogue. Preserve the Guide’s plan and fee hashes. Group plans by audience, with aligned club facts and a stacked mobile layout. The 1 PLY and 2 PLY fan-message rates lead into the fee disclosures. The pricing route uses the shared masthead, internal logo transition and final frame. See [Hero, Guide and Pricing](HERO-GUIDE-AND-PRICING.md) for the design rationale.

## The Next Game

The wordmark entrance, player-led hero and role story form one sequence. Daddy Yankee’s site uses a mark-led entry, a change in scale as moving artwork moves into a bounded frame, and discrete transitions between chapters. PLYAZ carries that rhythm into the mark, the footballer and the roles. [Reference](https://daddyyankee.com/) · [Chapter motion](https://www.awwwards.com/sites/daddy-yankee)

- Home opens on the original footballer against oversized type and then flows into the six-role sequence. The two follow-up examples enter as a pair. The cost preview uses a shorter stagger and the floodlit pitch resolves the close.
- The Guide uses line and copy reveals around its chapter titles and viewer. Clubs uses its photo strips where the selected job changes. Plans & Fees animates the opening and section headings, leaving prices, figures and comparisons at rest.
- A first-visit mark is independent of route wipes. Repeat and restored visits open directly. Use `/?intro=1` to review the first-visit animation again.

## Next chapter directions

- **Home.** After the role sequence, give one real player story the next full-width frame. The pairing is one authentic clip and one actual consequence, such as a trial invite or a funded trip. Put the price summary after that story on white paper.
- **Guide.** Keep the sticky chapter links as the navigation. The best next transition is a matched move across three approved product screens, from a clip to a message to a campaign, with the headings sitting outside the moving frame.
- **Clubs.** Keep the manual photo strips as the primary interaction. With an approved club story, use one club’s vacancy, outreach and funding actions across the three scenes so the images and copy tell the same story.
- **Plans & Fees.** Let the heading settle once and keep the numbers and row positions stable. Use the existing deep links to land on the relevant comparison or fee.

## Artwork

The home hero reuses the footballer cutout from the previous PLYAZ site, served as responsive WebP files. The earlier wet-pitch stills and local motion files remain in the asset folder but are not loaded by the hero.
