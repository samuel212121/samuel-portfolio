# Samuel · Web developer portfolio

Open `index.html` in a browser (double-click works) or upload the whole folder to any web host.

## Folders

```
index.html          the page structure
css/
  base.css          reset, top bar, colour tokens (dark)
  hero.css          hero, key wall, pawns
  intro.css         eagle intro and the "served website" scene
  phone.css         the desk phone that opens from every contact button
  cards.css         services strip, industry card overlay and animated scenes
  themes.css        light / dark colours, top bar, glass toggle
  sections.css      services grid and "Meet Samuel"
  work.css          Work page and preview
  language.css      clearer copy styles and Amharic fonts
js/
  config.js         YOUR PHONE, EMAIL and the eight industries
  i18n.js           ALL text in English and Amharic
  core.js           shared helpers and the key wall
  cards.js          industry card content and scenes
  keys.js           keys follow the cursor
  intro.js          eagle intro (nudge at 10s, leaves at 40s)
  hero.js           hero pawns
  phone.js          desk phone, key beep (on by default, remembered)
  wizard.js         step flow and the brief wizard
  photos.js         points to your photos
  theme.js          light / dark mode
  meet.js           flipping photo
  work.js           Work page: YOUR PROJECT LINKS
  main.js           applies the language, starts the page
assets/
  photo-a.webp      denim jacket photo
  photo-b.webp      black and white photo
  favicon.svg
```

Scripts are plain (not modules), so the folder works when opened straight from disk.

## Things you will want to change

| What | Where |
|---|---|
| Phone number / WhatsApp | `js/config.js` → `WHATSAPP` (international format, e.g. `251988133678`) and the number in `js/phone.js` → `NUM`, plus the two `tel:` links in `index.html` |
| Email (shows the email buttons) | `js/config.js` → `CONTACT_EMAIL` |
| Real project links | `js/work.js` → `WORKS`, put the link in each `url`. While it is empty, the Visit site button does nothing |
| Project names, text, what you built | `js/work.js` → `WORKS` (`title`, `type`, `blurb`, `built`) |
| Any text, English or Amharic | `js/i18n.js` |
| Industry card text | `js/cards.js` → `CONTENT` (English), `js/i18n.js` → `AM.content` (Amharic) |
| Photos | replace the files in `assets/` (keep the names) |
| Eagle timing | `js/intro.js` → the `10000` (nudge) and `40` (leaves at 40 seconds) |
| Key beep on/off by default | `js/phone.js` → `snd=` |

## Fonts

Fonts load from Google Fonts (Anton, Inter, Instrument Serif, Noto Sans Ethiopic and the card fonts), so the page needs an internet connection to show them. Without it the page still works with fallback fonts.
