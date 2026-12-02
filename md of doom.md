# DOOMSDAY HACKATHON — Exact Website Recreation Specification

> **Purpose:** Recreate the existing Doomsday Hackathon website as closely as possible from this specification. Treat this document as an implementation brief, not as permission to redesign the site. Preserve the layout, content, visual hierarchy, colours, typography, animations, interactions, and responsive behaviour described below.
>
> **Reference implementation:** `doomsday-index-updated.html` (the current approved website). For a pixel-faithful recreation, use that HTML file as the asset source for its two embedded hero images. The hero artwork and title artwork are embedded as Base64 data in the reference HTML; reuse those exact images rather than generating substitutes. The six theme slides themselves must remain CSS-only backgrounds with no character artwork.

---

## 1. Project identity and implementation constraints

- Website name: **Doomsday Hackathon**.
- Build a single-page, responsive event website.
- Preferred implementation: semantic HTML5, one CSS stylesheet, and vanilla JavaScript. Do not introduce a framework or build tool unless the existing project already requires one.
- No backend or database is required for the current website.
- Keep all sections on one page and use in-page anchor navigation.
- Do **not** create a separate Tracks section or Tracks navigation item. The event has a **Themes** section with six horizontally navigable slides.
- Do not add new superhero illustrations, character renders, warning labels, armour-integrity readouts, or other character artwork to the theme slides. The theme slides are abstract, animated technical backgrounds only.
- Keep the existing hero artwork/title artwork from the reference `index.html`; the “no character artwork” restriction applies to the six theme-slide backgrounds, not to replacing the pre-existing hero design.
- The registration URL is currently a placeholder (`#register`). Do not invent a Google Form URL. Make it easy to replace the `REGISTER_URL` constant when the real URL is available.
- The brochure URL is currently `brochure.pdf`, expected to sit beside `index.html`.

## 2. Overall visual direction

Create a dark, futuristic, cinematic, military/HUD-inspired interface. It should feel like a clean sci-fi event command interface, not a bright conventional college website.

### Main palette

| Purpose | Value |
|---|---|
| Main background | `#020503` |
| Main text | `#e7f3ea` |
| Muted text | `#9db3a4` |
| Lime highlight | `#b9ff6b` |
| Primary neon green | `#45ff7a` |
| Deep green | `#17a84a` |
| Main green edge | `rgba(90,255,140,.55)` |
| Deep panel surface | `#030a06` / `#07150d` |

Use restrained neon-green glows, fine borders, transparent green overlays, faint grid lines, and thin gradient separators. Most of the page should remain almost black. Do not overfill the layout with bright panels.

### Fonts

Load these Google Fonts:

- `Orbitron` weights 500 and 700 — countdown/numeric HUD details.
- `Rajdhani` weights 500, 600 and 700 — body text and interface labels.
- `Russo One` — display headings and section titles.
- `Black Ops One` — title fallback/hero heading font stack.
- `Permanent Marker` — retained in the font stack as the brush accent fallback.

Use the following CSS font stacks:

```css
--f-title: "Black Ops One", "Russo One", "Arial Black", Impact, sans-serif;
--f-display: "Russo One", "Arial Black", Impact, sans-serif;
--f-brush: "Permanent Marker", "Marker Felt", "Comic Sans MS", cursive;
--f-num: "Orbitron", "Eurostile", "Arial Narrow", sans-serif;
--f-body: "Rajdhani", "Segoe UI", system-ui, -apple-system, sans-serif;
```

### Global background texture

- Use `#020503` as the page background.
- Add a subtle fixed green grid using two 64px repeating linear gradients, each with approximately `rgba(90,255,140,.04)` one-pixel lines.
- Add a very soft green radial glow rising from the bottom centre.
- Mask the fixed grid with a large radial/elliptical mask so it fades toward the outer edges.
- Keep this decorative layer fixed, behind the page content, and non-interactive.
- Add a thin green gradient separator near the top of each main section.

### Layout conventions

- Main content width: maximum `1180px`, centred.
- Main section vertical padding: approximately `clamp(5rem, 12vh, 8.5rem)`.
- Side padding: approximately `clamp(1.2rem, 5vw, 4rem)`.
- Use smooth anchor scrolling and a thin custom green scrollbar where supported.
- Use subtle ghost text behind section headings: oversized transparent text with a faint green outline. The ghost word is supplied by a `data-ghost` attribute.

---

## 3. Header and navigation

Create a fixed header at the top of the page with:

1. A compact geometric hexagon/lettermark logo on the left. Draw it with inline SVG: green outline, hexagonal outer shape, and a simple inner geometric letterform.
2. A thin horizontal gradient line.
3. Navigation links: **About**, **Themes**, **Prizes**, **FAQ**.
4. A green outlined/chamfered **Register** button on the right.
5. A two-pixel scroll-progress indicator along the bottom edge of the header.

### Header behaviour

- Initially transparent over the hero.
- After the page scrolls more than approximately 40px, apply a translucent near-black background, backdrop blur, subtle green bottom edge, and slightly tighter vertical padding.
- Highlight the currently visible navigation section with white text and a green underline/glow.
- Navigation links scroll to `#about`, `#themes`, `#prizes`, and `#faq` respectively.
- Register links use the `REGISTER_URL` setting described in Section 11.
- On mobile (around `760px` and below), compact the header: logo and Register remain on the top row; navigation spans the next row; hide the decorative horizontal line.
- Preserve visible keyboard focus styling.

---

## 4. Hero section

The hero is a full-viewport opening section with a dark cinematic background. Reuse the exact embedded 1600×900 background image and the existing embedded WEBP title/logo artwork from `doomsday-index-updated.html`.

### Hero composition

- Full viewport height (`100svh` with a `100vh` fallback).
- Background artwork fills the area using cover-style sizing. Its top positioning should preserve the important focal point when the browser is wide and short.
- Add a slow zoom animation to the artwork.
- Add a dark overlay: stronger shading at the top, a subtle fade to the page background at the bottom, and a vignette around the outside.
- Recreate the subtle green eye/focal glows, including soft halo, bright core, and horizontal light streak layers if they exist in the reference image composition.
- Keep any hero overlay/canvas effects behind the title and buttons.
- Hero title artwork displays **Doomsday Hackathon**. Use the exact original title image asset and a duplicate image layer for a brief glitch effect. Keep an accessible visually-hidden text heading (`Doomsday Hackathon`).
- Tagline: **The end is near…**
- Large three-part countdown: **Hours**, **Minutes**, **Seconds**.
- First hero action: **Forward to main page** → `#about`.
- Second hero action: **Download PDF** → `brochure.pdf` (download attribute).
- Bottom-left HUD text: **Event dates: 20–31 Dec 2026**.
- Bottom-right HUD text: **First-year students only · Teams of 1 to 4**.

### Hero motion

- Slow background zoom/pan.
- Soft pulsing green focus glows.
- Rare brief green flash/lightning surge, only while the hero is in view and the page is visible.
- A lightweight canvas layer can draw faint drifting smoke/puffs and rising ember particles. Keep it subtle; do not obscure text.
- On fine-pointer devices, allow gentle mouse parallax on the hero artwork.
- Countdown values update against **31 December 2026, 23:59 IST**. Animate changed digits subtly, without causing layout shifts.
- When the countdown reaches zero, change the tagline to **The end is here…**.
- Respect `prefers-reduced-motion: reduce`: disable continuous movement and flashes, and show a static readable composition.

---

## 5. Scrolling ticker

Immediately after the hero, add a horizontally scrolling, dark-green ticker with thin green top and bottom borders. It contains repeated copies of the following facts so the loop appears continuous:

- **6** themes
- **Dec 20–31** 2026
- **First-year** students only
- Teams of **1 to 4**
- **Google Form** submission
- **Internship** first prize

Use display font for ticker text, lime highlight for emphasized words/numbers, and a small outlined diamond separator after each item. Use a slow continuous marquee (approximately 42 seconds per loop). Mark this ticker decorative (`aria-hidden="true"`).

---

## 6. About Doomsday section

Section ID: `about`.

### Layout

- Two-column layout on desktop, approximately 1.05fr / 0.95fr with a generous gap.
- Left: introduction and four compact fact cards.
- Right: submission details and organiser card.
- Collapse to one column on tablet/mobile.

### Left-column exact content

Ghost heading: **About Doomsday**

Visible heading:

**Your first hackathon starts here!**

Introductory paragraph:

> Doomsday is a beginner-friendly hackathon exclusively for first-year students. Build, experiment, and showcase your creativity in a comfortable environment designed for your very first hackathon experience.

Supporting line:

> No experience needed. Just bring your ideas and build something!

Show four fact cards in a 2×2 grid:

| Label | Value |
|---|---|
| Dates | Dec 20–31, 2026 |
| Eligibility | First-year students only |
| Team size | 1 to 4 members |
| Submission | Google Form |

Fact cards have a thin green left edge, subtle green wash, and understated inset border/glow.

### Right-column exact content

Kicker: **Submission details**

Heading: **Submit just 3 things.**

Supporting copy:

> Send your project through the Google Form.

Show a vertical timeline/list with these three entries:

1. **Live website link**
2. **GitHub repository link**
3. **Project demo video**

Use small numbered labels (`01`, `02`, `03`) in lime. The list has a fine vertical line that fills progressively as the user scrolls through it. Each item marker lights up as it enters the reading area.

Organiser card:

Kicker: **Organised by**

Heading:

**Students of Class C, CSE – Semester 1**

Names, in this exact order:

- Paul Isahak Jose
- Vishnupriya K Vinod
- Namakshara Nandith Nambelath

Style the card with a very subtle green gradient, a fine green border, and `//` prefixes before each name.

---

## 7. Themes section — six swipeable theme pages

Section ID: `themes`.

This is the key feature of the website. It replaces the old Tracks section completely.

### Section heading

Ghost heading: **Themes**

Visible heading: **Choose your universe.**

Supporting copy:

> Six worlds of ideas. Swipe through the themes and find what you want to build.

### Carousel structure and controls

- Create one horizontal carousel with exactly **six** full-width slides.
- Each slide occupies 100% of the carousel viewport width and has a consistent height.
- Desktop slide height: approximately `clamp(470px, 54vw, 620px)`.
- Mobile slide height: approximately `clamp(440px, 68svh, 560px)`.
- Use CSS scroll snapping (`scroll-snap-type: x mandatory`) and smooth horizontal scrolling.
- Hide the browser scrollbar while preserving touch scrolling.
- Add two clear square/corner-cut arrow buttons under the slide: previous and next.
- Display a counter such as `01 / 06`, updating as the user changes slides.
- Disable the previous button on slide 1 and the next button on slide 6.
- Support touch swipe, trackpad horizontal scrolling, mouse/keyboard focus, and ArrowLeft/ArrowRight when the carousel viewport is focused.
- The carousel must not auto-advance.
- Use semantic slide labels (e.g. “Theme 1 of 6: Loki, God of Mischief”) and accessible button names (“Previous theme”, “Next theme”).

### Theme-slide visual treatment

Each of the six pages must share the same structural background system:

- Nearly black base (`#020704` / `#020805`).
- A faint square grid, around 56px on desktop and 42px on mobile.
- A very soft radial colour glow behind the centre.
- A fine rectangular HUD frame inset approximately 7.5% from each edge.
- Four camera/focus-style corner brackets: top-left, top-right, bottom-left, bottom-right. Each bracket is made from two thin perpendicular lines and a small outlined square/node at its endpoint.
- Thin horizontal rails near the top and bottom inner edges.
- Four small glowing diamond/square nodes near the ends of the horizontal rails.
- A slow, subtle moving grid animation.
- A translucent scanning beam that travels vertically through the background.
- Gently pulsing corner brackets and blinking focus nodes.
- Keep all background effects low contrast. The central title and text remain the most readable elements.
- The slides contain **no character images, character silhouettes, Iron Man artwork, warning text, armour-integrity readouts, or illustrative superhero graphics**. Use only the abstract grid/HUD/camera-focus styling.

### Exact theme copy and order

#### Theme 1 — Loki

- Kicker: `01 / THEME ONE`
- Title: **LOKI – GOD OF MISCHIEF**
- Subtitle: **Chaos, Pranks & Creative Coding**
- Description:

> Build something unpredictable! AI prank generators, deception-detection tools, illusion-based interfaces, or applications that trick users in unexpected ways.

- Accent colour: soft neon green `#75ff9a`.
- Soft glow: `rgba(75,255,135,.16)`.
- Grid: `rgba(105,255,155,.075)`.

#### Theme 2 — Captain America

- Kicker: `02 / THEME TWO`
- Title: **CAPTAIN AMERICA – THE FIRST SHIELD**
- Subtitle: **Defense, Safety & Rapid Response**
- Description:

> Build tools that protect people when it matters most! Emergency alert networks, personal safety trackers, disaster-response dashboards, or digital defense systems that keep communities safe.

- Accent colour: cyan `#64dcff`.
- Soft glow: `rgba(55,190,255,.14)`.
- Grid: `rgba(90,210,255,.07)`.

#### Theme 3 — Spider-Man

- Kicker: `03 / THEME THREE`
- Title: **SPIDER-MAN – FRIENDLY NEIGHBORHOOD TECH**
- Subtitle: **IoT Gadgets, Wearables & Smart Sensors**
- Description:

> Build connected hardware with sharp instincts! Smart-campus sensors, gesture-controlled wearables, real-time tracking devices, or everyday IoT gadgets that sense and react to the world around them.

- Accent colour: warm amber `#ffc17a`.
- Soft glow: `rgba(255,155,65,.14)`.
- Grid: `rgba(255,183,110,.065)`.

#### Theme 4 — Iron Man

- Kicker: `04 / THEME FOUR`
- Title: **IRON MAN – GENIUS ARCHITECT**
- Subtitle: **AI Tools, Co-Pilots & Automation**
- Description:

> Build your own J.A.R.V.I.S.! Intelligent AI assistants, workflow automations, diagnostic co-pilots, or smart decision-making tools engineered to solve complex problems at lightning speed.

- Accent colour: coral/red `#ff7180`.
- Soft glow: `rgba(255,65,90,.13)`.
- Grid: `rgba(255,105,125,.065)`.
- **Important:** This is text only. Do not add an Iron Man image or character graphic to the slide.

#### Theme 5 — Doctor Strange

- Kicker: `05 / THEME FIVE`
- Title: **DOCTOR STRANGE – MULTIVERSE REALITY**
- Subtitle: **AR, VR & Extended Reality**
- Description:

> Build applications that blur the boundary between the digital and physical worlds. Explore augmented reality, virtual environments, and spatial computing.

- Accent colour: violet `#b9a0ff`.
- Soft glow: `rgba(150,105,255,.14)`.
- Grid: `rgba(180,150,255,.07)`.

#### Theme 6 — Groot

- Kicker: `06 / THEME SIX`
- Title: **GROOT – GUARDIAN OF PLAY**
- Subtitle: **Games, Interactive Worlds & Gamified Experiences**
- Description:

> Build something fun that brings people together! Browser or mobile games, cooperative multiplayer adventures, interactive stories, or playful experiences that grow with every move.

- Accent colour: seafoam `#8ce8d4`.
- Soft glow: `rgba(75,220,190,.13)`.
- Grid: `rgba(105,235,210,.07)`.

### Theme text styling

- Centre the content horizontally and vertically.
- Content width approximately 78% (maximum 780px) on desktop and 76% on mobile.
- Kicker: Orbitron, approximately 0.78rem, letter spacing around 0.28em, coloured with the slide accent.
- Title: Russo One, responsive size approximately `clamp(1.5rem, 3.15vw, 2.7rem)`, white-green text, light accent-coloured glow. Let long titles use a little more maximum line width.
- Subtitle: uppercase Rajdhani, bold, approximately `clamp(.93rem, 1.35vw, 1.15rem)`, coloured with the slide accent.
- Description: muted light green/grey (`#bfd0c5`), approximately `clamp(1rem, 1.45vw, 1.18rem)`, maximum width around 62ch, line-height around 1.55.

### Theme animation timing

- Grid drift: approximately 24 seconds, linear, infinite.
- Scan beam: approximately 8 seconds, ease-in-out, infinite.
- Corner opacity pulse: approximately 5 seconds, ease-in-out, infinite.
- Focus node blink: approximately 3.6 seconds, ease-in-out, infinite.
- Use different negative animation delays on selected slides so the effects do not all pulse in sync.
- Under `prefers-reduced-motion: reduce`, stop the grid, scan, corner, and node animations and disable smooth scrolling.

---

## 8. Prizes section

Section ID: `prizes`.

Do not recreate the old cash-prize podium or multiple prize cards. There is only one prize feature.

Ghost heading: **First Prize**

Visible heading: **Build something worth taking further.**

Supporting copy:

> The first prize is an opportunity to take your work beyond the hackathon.

Centre one wide chamfered futuristic panel with:

- Overline: **FIRST PRIZE**
- Main prize: **Internship Opportunity**
- Sponsor line: **Sponsored and provided by Srishti Robotics.**

The panel has a deep-green surface, very subtle green radial glow from the top centre, fine green edge, and a restrained hover lift/glow. Do not invent a monetary prize or additional awards.

---

## 9. FAQ section

Section ID: `faq`.

- Use the slightly alternate dark-green section background.
- Desktop: two columns, with heading/intro on the left and accordion questions on the right.
- Mobile/tablet: one column; remove sticky positioning when the viewport is narrow.

Ghost heading: **FAQ**

Visible heading: **Questions, answered.**

Supporting copy: **Everything to know before kickoff.**

Use six native `<details>` / `<summary>` accordion items. Preserve this exact wording:

1. **Who can take part?**
   - Doomsday is exclusively for first-year students.
2. **How many people can be on a team?**
   - Teams can have 1 to 4 members.
3. **Do I need previous hackathon experience?**
   - No experience needed. This is a beginner-friendly hackathon created for your first hackathon experience.
4. **What do I need to submit?**
   - Submit just three things: your live website link, your GitHub repository link, and your project demo video.
5. **How do I submit my project?**
   - Submit your project through the Google Form.
6. **When is Doomsday happening?**
   - December 20–31, 2026.

Accordion styling: fine translucent green border, near-black/green gradient surface, a narrow green indicator bar that expands when open, and a small animated plus/minus-style icon at the far right. The open state receives a slightly brighter border and subtle green glow.

---

## 10. Registration section and footer

### Registration section

Section ID: `register`.

Use a centred wide rectangular CTA frame with:

- Fine green border.
- Four L-shaped green corner marks.
- Dark transparent green background with a faint 40px grid.
- Soft green radial glow near the top.
- A gentle scanning highlight moving down the frame.

Exact content:

**Register before the clock hits zero.**

> First-year students only. Teams of 1 to 4. Submit through the Google Form.

Display a compact three-field timer:

- Hours
- Minutes
- Seconds

CTA button: **Register your team**.

The button must use the `REGISTER_URL` setting; until a real URL is supplied, it remains anchored to `#register` and must not be presented as a working external form link.

### Footer

- Darker footer surface with a thin green top border.
- Left: the same geometric green logo and **Doomsday Hackathon** wordmark.
- Tagline: **Six themes. Your first build starts here.**
- Footer links: **About**, **Themes**, **Prizes**, **FAQ**.
- Register button at the right on wide screens; stack neatly on smaller screens.
- Copyright line: **© 2026 Doomsday Hackathon**.

---

## 11. Required JavaScript behaviour and configuration

Use small, defensive vanilla-JavaScript modules/IIFEs. Keep interactions working without a framework.

### Editable configuration

Provide these settings near the top of the main script:

```js
const TARGET_ISO = "2026-12-31T23:59:00+05:30";
const REGISTER_URL = "#register"; // replace only when the official Google Form URL is supplied
const PDF_URL = "brochure.pdf";
```

### Countdown

- Hero countdown uses `TARGET_ISO` and updates several times per second (the reference uses a 250ms interval).
- Register-panel mini timer shows hours, minutes, and seconds and updates twice per second.
- Clamp negative differences to zero.
- Format every displayed value as two digits.
- Update the hero tagline to “The end is here…” once the target reaches zero.
- Recalculate on tab visibility changes.

### Register and PDF links

- Set every `.js-register` link to `REGISTER_URL`.
- If `REGISTER_URL` is an HTTP(S) URL, open in a new tab and set `rel="noopener"`.
- Set the hero `#pdfLink` href to `PDF_URL` and retain the download behaviour.
- Do not invent or hard-code an unprovided form URL.

### Header and scroll interactions

- Toggle the compact/solid header after scroll position 40px.
- Update the thin header progress bar based on page scroll position.
- Update active navigation link based on which section intersects approximately 45% of viewport height.
- Use passive scroll listeners and `requestAnimationFrame` throttling for scroll work.
- Apply a small parallax offset to large ghost section-heading text when motion is allowed.
- Animate the About timeline progress line and light up items as the user scrolls.

### Reveal animations

- Elements with `.reveal` should initially be hidden only when JavaScript is enabled.
- Use `IntersectionObserver` to add `.in` once an element reaches about 15% visibility, then unobserve it.
- Use a brief stepped “power-on” flicker/reveal effect with optional per-element delay (`--d`).
- If reduced motion is enabled or IntersectionObserver is unavailable, show the elements without requiring animation.

### Panel spotlight

- On pointer movement inside `.panel`, update CSS variables `--mx` and `--my` to position a subtle radial highlight under the cursor.
- Clear those properties when the pointer leaves.

### Theme carousel

- Use scroll position divided by viewport width to identify the current slide.
- `Previous` and `Next` buttons scroll exactly one slide at a time.
- Clamp the target slide index between 0 and 5.
- Update the two-digit counter and disabled state of the arrows on scroll and resize.
- Support ArrowLeft and ArrowRight when the carousel viewport is focused.
- Honour reduced-motion preference by using instant rather than smooth scrolling.

### Performance and accessibility

- Avoid excessive DOM work in animation frames.
- Stop or reduce canvas/continuous effects when the document is hidden.
- Cap canvas device-pixel ratio around 1.5.
- Add `aria-hidden="true"` to decorative backgrounds, particles, rails, nodes, and icon SVGs.
- Use semantic headings, nav landmarks, main/footer landmarks, real buttons, and native accordion elements.
- Ensure all links/buttons have understandable accessible names and visible keyboard focus.
- Keep sufficient text contrast over every theme accent colour.
- Respect `prefers-reduced-motion` throughout the whole website.

---

## 12. Responsive requirements

The recreation must be fully usable on phone, tablet, laptop, and wide desktop screens.

- Main content never causes horizontal page overflow.
- Header compacts under approximately 760px; links remain readable and tappable.
- About grid switches from two columns to one under approximately 900px.
- Theme carousel remains one slide wide at all breakpoints; only the internal typography, background grid spacing, slide height, and corner offsets change.
- Theme slide title and description must remain inside the frame on narrow devices. Long theme titles may wrap onto multiple centred lines.
- Theme arrow targets should be at least 44×42px on mobile.
- FAQ becomes one column under approximately 900px and is no longer sticky.
- Footer stacks under approximately 860px.
- On small screens hide the bottom hero HUD readouts if they make the hero crowded.
- Ensure countdown values, CTA buttons, organiser names, and all theme descriptions remain visible without clipping.

---

## 13. Exact page order and navigation map

Build the page in this exact order:

1. Fixed header/navigation.
2. Hero (`#top`).
3. Continuous fact ticker.
4. About Doomsday (`#about`).
5. Six-slide Themes carousel (`#themes`).
6. Single First Prize section (`#prizes`).
7. FAQ accordion (`#faq`).
8. Registration CTA (`#register`).
9. Footer.

Navigation contains only:

- About → `#about`
- Themes → `#themes`
- Prizes → `#prizes`
- FAQ → `#faq`
- Register → `REGISTER_URL`

**Do not add:** Tracks page/section, a Tracks menu item, multiple cash-prize podiums, extra prize categories, additional event dates, invented eligibility rules, or invented organiser details.

---

## 14. Final acceptance checklist

Before considering the recreation complete, verify all of the following:

- [ ] Page title is “Doomsday Hackathon”.
- [ ] Dark near-black and neon-green visual identity matches the reference.
- [ ] Original embedded hero background and title assets are reused.
- [ ] Hero countdown counts down to 31 December 2026, 23:59 IST.
- [ ] Hero has “Forward to main page” and “Download PDF” actions.
- [ ] Header has About, Themes, Prizes, FAQ, and Register only.
- [ ] Ticker includes all six event facts and loops smoothly.
- [ ] About text, four fact cards, three submission items, and organiser names match this document exactly.
- [ ] Themes contains exactly six slides in the specified order, with all exact titles, subtitles, and descriptions.
- [ ] Theme slide backgrounds use only abstract grids, corner focus brackets, small square/diamond markers, thin rails, glow, and subtle animation.
- [ ] No Iron Man/character artwork, warning label, or armour-integrity readout appears inside the theme slides.
- [ ] Theme slides work with swipe, trackpad, arrow buttons, and keyboard arrows.
- [ ] Theme counter and disabled arrow states update correctly.
- [ ] The old Tracks section and Tracks links are absent.
- [ ] Prize section shows only the Srishti Robotics internship opportunity.
- [ ] FAQ contains the six exact questions and answers.
- [ ] Registration area shows the correct eligibility, team size, Google Form submission note, and mini timer.
- [ ] Register links use the configurable placeholder until an official Google Form URL is provided.
- [ ] Footer matches the specified wordmark, tagline, links, and copyright.
- [ ] Website is responsive and has no horizontal overflow.
- [ ] Keyboard focus is visible and reduced-motion preferences are respected.
- [ ] Browser console has no errors; all sections, buttons, counters, and anchor links are tested.

---

## 15. Source-of-truth note

This Markdown file describes the current approved version of the website. When a detail in this specification and the supplied `doomsday-index-updated.html` differ, inspect the reference HTML and preserve the current implementation unless the change is explicitly requested. In particular, the two large hero images are embedded data assets in the HTML and are not reproduced as binary data inside this Markdown document. Reuse those exact embedded assets for the closest possible visual match.
