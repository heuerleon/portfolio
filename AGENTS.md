# Portfolio

Astro site deployed to Vercel, English only. Pages are static except the contact endpoint
(`src/pages/api/contact.ts`) and the catch-all redirect. Components are `.astro` with inline
`<script>`s; React is only used for the contact form island and the pieces it needs (`Toast`,
`Button`, `Icons`). Plain SCSS in `src/styles` (`base.scss` for elements and single-purpose classes,
`layout.scss` for structure, `media.scss` for breakpoints).

Read `DESIGN.md` before changing anything visual, and follow it.

## Comments

Comments are code: they have to be maintained, and most are stale the day they are written. Write
none by default.

- Prefer a descriptive identifier over a comment. A comment that says _what_ the code does is a
  rename waiting to happen.
- Only write one for what the code genuinely cannot say: a browser quirk, a constraint tying two
  values together, a coupling to something in another file, or a decision whose obvious alternative
  is wrong.
- Never narrate history ("now spans the whole page", "no longer needed"). Git holds that.
- The banner headings in the SCSS files mark structure, not commentary. Leave them.
