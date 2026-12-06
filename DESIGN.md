# PLYAZ marketing design

The brand reference is [PLYAZ Design System](</Users/bhujoy/Projects/active/PLYAZ/brand/design-system.html>). The homepage composition comes from the pre-migration football site. Both sources guide future changes.

## Typography and colour

Use locally served General Sans for marketing headlines, body, navigation and controls. Set the hero in uppercase with −0.03em tracking. The reference calls its display weight 900. The supplied variable font ends at 700, so use its actual bold master. Body copy uses 400–500 and labels use 600–700.

Set emotional accents in locally served Playfair Display **700 italic**. Clip the marketing gradient to the letterforms. Use the same gradient for primary actions, with dark text for contrast. The shared token is `--gradient-mkt`, a 135° gradient from amber (#FFA132 at 0%) to orange (#FF4D00 at 100%). Large surfaces use obsidian, white and the established editorial paper (#FBFAF7). Maintain room around typography, square photographic frames and pill-shaped actions.

The product design section of the reference defines Inter, Montserrat, JetBrains Mono and a purple-to-orange gradient for application screens. Marketing components use the marketing palette and type above.

## Composition and motion

- **Hero.** Keep the masked three-line headline, full-height footballer and outlined “In play” on separate planes. On desktop each leaves at its own speed. A fine pointer moves the athlete and ghost in opposite directions. Scroll rotates the striking shin from the knee, then carries the spinning ball through a shallow arc. Reverse scroll returns it to the boot. On phones the full athlete sits beside the lower headline lines, above the copy. Reduced motion shows the contact pose.
- **Saturday story.** Keep the studio Word Drum and its player, scout and fan controls. Wheel input continues naturally beyond the last perspective.
- **Roles.** Four photographic strips reveal the selected role against a tilted backplate. A short perspective transition introduces its text. Preserve all six role links and their individual guide destinations.
- **Product walkthrough.** Use the dark photographic filmstrip for profiles, footage, conversations and campaign milestones. Each frame links into the guide. Desktop scroll advances the rail. Mobile and reduced-motion layouts allow native horizontal scrolling.
- **Masthead.** Align the wordmark and navigation to the editorial grid. Use a paper surface, active link underline, black signup pill, two-line mobile menu and a fine flame progress rule.
- **Floodlights.** Open a cropped window onto the pitch, expanding the photograph through the outlined headline. Keep both closing actions available.
- **Guide and partners.** Retain the product coverflow and manually controlled club photo strips.

Before changing or removing an established motion section, review the proposed change with the site owner. Check the hero at desktop and phone widths, direct role links, reverse scroll, keyboard focus and reduced motion. Initial HTML must contain the copy and actions. Animations should clean up on route departure and preference changes.
