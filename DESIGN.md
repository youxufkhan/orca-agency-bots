# Design: the crew

Every bot is a character. The site and README are one place where the crew stands around, waiting for work. The characters carry the colour; everything else stays plain.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| mint | `#a4e9c8` | the ground, on every page |
| floor | `#86d9b1` | the strip the crew stands on |
| ink | `#1c1440` | text, code blocks, the rules section |
| paper | `#fff8ea` | anything written: the job to sign, closed sections, docs |
| red | `#f0452d` | main button and the Never label, with dark text on it |
| brick | `#c02a14` | red text and marks on paper: ticks, the Released stamp |
| yellow | `#ffc928` | the word Never on ink |

Red text on mint or white text on red fails contrast. Use the pairs above. Light only: the README images paint their own ground, so they read the same in GitHub dark mode.

## Type

Bricolage Grotesque (OFL-1.1, self-hosted from `@fontsource-variable/bricolage-grotesque`; the licence is copied into the build). Headings 800, tight. Body 500, long text 400. Code uses the system monospace.

## Characters

`site/cast.mjs` draws them all from one set of parts. A bot's place in `scripts/roster.json` sets its head, body, face and paint; its hat and tool are picked by hand. Leads are taller and wear a sash. A new bot needs one line in `cast`.

- Bots have dials for ears and painted skin. The person has real ears, hair and a nose. "You" is always the person, never a bot.
- No near-black faces with pale features: that reads as a caricature.
- Everything is drawn in code for this project. No generated art, no outside characters or logos.

## Layout and motion

- The crowd on the landing page is the one big moment. Signing is the calm second one.
- Words are few. Full template text sits in closed sections on each bot's page.
- Characters stand on something. They do not float in cards.
- Under reduced motion everything lands at once. Without JavaScript the crew stands in its teams and every page is complete.

## Orca panel

`plugin/` uses Orca's own theme colours and font. Only the characters bring colour, and they stand on mint in both themes, because their dark legs and hats vanish on a dark panel.

## Adding a department

`offer()` in `site/build.mjs` is the one block for a department bot: its name, then **Add to Orca** when it has a link, or its command when it does not. It appears on the landing line-up, the bots index and each lead's page. A lead's drawing stands for its department bot.

## Images

`assets/readme/*.svg`, `site/assets/og.png` and `favicon.svg` were made from the same drawings. Headline text in them is outlined, because GitHub does not load fonts in SVG. So were the plugin's `icon.png` and `cover.png`. They are finished files: the script that composed them is not in this repository, and they do not follow the roster.
