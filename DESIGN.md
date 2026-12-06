# Design

The site is dark, quiet and typographic. One blue accent, generous space, and motion that changes
colour or opacity rather than moving things around. When something new is needed, build it from what
is described here; if it doesn't fit, ask before inventing a new pattern.

## Principles

- **Space structures the page, not lines.** Sections are separated by padding and the alternating
  `.alt-section` background. Groups inside a section are separated by gaps. No dividers, rules or
  borders inside cards.
- **One accent.** `--accent` (brand blue) marks interaction, the hero tagline and the card metadata line. Everything else is
  `--main-color`, `--fg-lighter` or reduced opacity. No gradients on text, no second accent colour.
- **Hover changes colour, opacity, background, border or shadow, not position.** Nothing lifts or
  slides on hover. Scaling is reserved for small standalone elements that already use it (social icons,
  portrait photo).
- **Reuse before inventing.** Projects and publications share one card (`LinkCard.astro`). A new list
  of linked items uses that card too.

## Tokens

All values come from the custom properties in `src/styles/base.scss`. Don't write raw colours, radii,
shadows or durations.

| Group    | Tokens                                                                  | Use                                                                                                                                                                                |
| -------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Surfaces | `--bg-dark`, `--bg`, `--bg-light`, `--bg-lighter`, `--bg-bright`        | Deepest to most raised. Sections use `--bg`; `.alt-section` switches it to `--bg-light`. Raised fills mix `--bg-lighter` into transparency (`color-mix(... 25–80%, transparent)`). |
| Text     | `--main-color`, `--fg-lighter`                                          | Body text and headings; metadata, placeholders and footnotes.                                                                                                                      |
| Lines    | `--bg-bright`, `--border-color`                                         | Resting card borders; input outlines, outline buttons, hovered cards.                                                                                                              |
| Accent   | `--accent`, `--accent-light`, `--accent-dark`, `--brand-*`              | Hover colour, focus outline, hero tagline, link underline, card metadata line.                                                                                                     |
| Status   | `--success-*`, `--error-*`, `--info-*`, `--warning-fg`                  | Toasts and form messages only.                                                                                                                                                     |
| Radii    | `--radius` (8px), `--radius-round`                                      | Cards, buttons, inputs and toasts; circles.                                                                                                                                        |
| Shadows  | `--shadow-lighter`, `--shadow-light`, `--default-shadow`                | Resting, hovered, prominent.                                                                                                                                                       |
| Motion   | `--trans-default` (200ms), `--trans-anim` (400ms)                       | Hover and state changes; overlays and appearing content.                                                                                                                           |
| Layout   | `--global-max-width` (1100px), `--gutter` (15px), `--nav-height` (60px) |                                                                                                                                                                                    |

## Typography

- One family: Geist (variable, 100–900), exposed as `--font-sans`.
- Body is 12pt, 14pt from 600px up. Paragraphs have `line-height: 1.5em` and `opacity: 0.8`.
- Section headings (`.section-heading`) and `h1` are 3em / 800. `h2` is 2em / 700. `h3` is 1.2em / 600;
  card titles are 1.3em / 800.
- Metadata is small (0.8em), weight 600: `--accent` directly under a card title, `--fg-lighter`
  elsewhere (card footers, form hints).
- Uppercase with letter-spacing is used once: the hero tagline. Don't use it for labels, badges or
  eyebrows.
- Long paragraphs are capped with `.p-capped` (750px).

## Spacing and layout

- Sections: `.padding-section` (90px top and bottom). Rows: `.padding-row` (20px).
- Content sits in `.container` (max 1100px) > `.row` > `.column` with `--gutter` side padding.
- Everything aligns to that content edge: the nav, headings and the outer edge of bordered elements
  like cards. Don't use `.col-no-padding` around anything with a visible border or fill.
- Grids of cards use `.card-grid`: two columns, 30px row gap and 40px column gap, one column at 800px and
  below.
- Breakpoints live in `media.scss`: 600px (font size), 800px (stacking), 1000px (column widths).

## Borders

- 2px everywhere: input outlines, outline buttons, hovered cards, focus outlines. The exceptions are
  the portrait ring (3px) and toasts (1.5px).
- A border outlines a control or a card, or shows state (hover, focus). It is never used to divide
  content.

## Separators

- Inline metadata is separated by a slash: `<span class="meta-separator">/</span>` (8px margin, 0.5
  opacity).
- Never bullets, middle dots or pipes.

## Interaction

- Links change to `--accent` on hover. `.link` draws a 2px accent underline that grows from the left;
  links inside paragraphs carry a 2px underline that turns accent.
- Icons and secondary items rest at reduced opacity (0.5–0.8) and go to 1 on hover.
- Focus uses a 2px `--accent` outline (inputs) or the same treatment as hover (cards).
- Anything that animates on entry respects `prefers-reduced-motion`.

## Components

### Link card (`src/components/LinkCard.astro`)

The only card on the site. The whole card is the link and opens in a new tab.

- At rest: 2px `--bg-bright` border, faint `--bg-lighter` fill (25%), `--radius`.
- On hover or focus: `--border-color` border, 40% fill, `--shadow-light`. No movement.
- Top-right: the open-in-new-tab icon in `--main-color`, hidden until hover (always shown at 0.6
  opacity on touch devices). It fades; it doesn't move.
- Order: title, metadata line (slash-separated, in `--accent`), body, footer. The footer is pushed to the bottom with
  space, not a divider, so footers line up across a row.
- The footer holds the technology icons (`TechStack.astro`, from `techStack.ts`), followed by any
  identifier such as a DOI.
- The link's `aria-label` names the item and where it goes.

### Buttons (`src/components/Button`)

- Primary: `--main-color` fill with dark text. Alternative: transparent with a 2px `--main-color`
  border.
- `--radius`, 40px high (50px for `large` from 600px up), 0.8em text, weight 500. Hover adds
  `--shadow-light`.

### Inputs

- Faint `--bg-lighter` fill, 2px `--border-color` outline, `--radius`. Hover raises the fill;
  focus raises it further and turns the outline `--accent`.

### Toasts (`src/components/Toast`)

- Status colours only, `--radius`, fade and rise in from the bottom centre.

### Icons

- `currentColor`, sized in `em`. UI icons are stroked (2px, round caps), drawn in `Icons.tsx`. Brand
  and technology marks come from `simple-icons` or `devicon`.

## Signature pieces

- The hero tagline turns like a pencil (`PencilText.astro`) between faces, in `--accent`.
- The portrait sits in a 3px `--bg-bright` ring and scales slightly on hover.

## Don't

- Pill badges, tags or chips.
- Uppercase letter-spaced labels outside the hero tagline.
- Timelines, rails or dots that connect items.
- Divider lines inside cards or between items.
- Lift, slide or nudge on hover (`translateY` and similar).
- Bullets or middle dots as separators.
- Gradient text, glows, or a second accent colour.
- 1px or 1.5px borders on new elements.
- A new card or list style when `LinkCard` fits.
