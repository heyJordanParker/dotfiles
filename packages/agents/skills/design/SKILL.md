---
name: design
description: Design UI components, page styling, CSS Architecture, and interactions. Use when building UI components, styling pages, or making visual or interaction Decisions.
---

# Frontend Design

- Good design is as little design as possible: fewer colors, fewer words, less clutter.
- Minimal mode is the default for admin surfaces, utilities, dashboards, and dense product work. Bold mode is for landing and marketing surfaces that must be distinctive and memorable.
- Every visual choice serves the User. A default that appears whatever the subject is not a choice.

## 1. Plan the surface before code

Name the User, what they are in the middle of doing when they reach the surface, and what it gets done for them. Then name its mode, the existing patterns it must respect, and the one memorable element. Then write a compact plan: the palette as named tokens, the type roles, and the layout as an ASCII wireframe.

### Give each thing on the surface its use to the User there, as /principle-work-backwards says
A label, a value, a state, or a control the User has no use for at that moment goes. Everything they came to do there can be done there.

### Check the plan against the generated defaults
Replace each part of the plan that a generator produces for any brief:
- a warm cream background with a serif display face and a terracotta accent
- a near-black background with one acid-green or vermilion accent
- identical rounded cards with one radius and one soft grey shadow, and gradient washes as decoration
- an all-caps tracked eyebrow above every heading, meta joined with middle dots, a monospace face for small labels, and an arrow appended to button text
- one word of a headline accented in italic, bold, or color
- numbered markers such as 01 / 02 / 03 on content that is not a sequence
- purple, violet, or blue-pink gradients, one-sided colored accent borders, and divider lines between sections
A brief that names one of these looks gets it exactly.

### Spend boldness in one place
One element is the memorable thing. Everything around it stays quiet. Bold mode follows `bold.md`.

## 2. Put visual behavior in CSS

React changes data, state, and attributes. CSS owns every visual state that CSS and data attributes can express: disabled, hover, focus, active, loading, visibility, size, spacing, transitions, and animation.
Example: `<aside data-collapsed={isCollapsed}>` plus `.sidebar[data-collapsed="true"] { width: var(--sidebar-width-icon); }`.
Never: conditional `className` strings for visual states CSS can read from attributes.

### Use block element modifier classes with Tailwind applied inside them
Markup gets semantic classes, and Tailwind supplies values inside CSS. Keep block element modifier depth to two levels, and start a new block instead of a grandchild selector.
Example: `.sidebar`, `.sidebar__header`, `.sidebar--collapsed`.
Never: `block__element__sub-element`, `w-[--x]`, or Tailwind version 4 `&--modifier` nesting.

### Scope variables where they are used
Design-system variables live in `theme.css`, app timing and easing in `global.css`, component variables in the component CSS file, and page overrides in the page CSS file.

### Split layout from component appearance
A structural slot holding a UI component carries both classes: the layout class owns grid area, placement, z-index, and position, and the component class owns background, padding, display, and gap.
Example: `<div class="frame__dock toolbar">` with `.frame__dock { grid-area: footer; }`.

### Use the platform's own primitives
`<dialog>` for modals, the `popover` attribute for menus and tooltips, CSS anchor positioning to place them, `<details>` for disclosure, and `<a>` for every navigation.
Never: a `<div onClick>` that navigates, or a JavaScript library for what one of these does.

## 3. Build layout, spacing, and type from the system

### Use grid or flex with gaps
Every block uses grid or flex, holds at least one dynamic-width column, and spaces with `gap`. Margins are only for sub-em optical corrections, `auto` alignment, or negative gap removal.

### Prefer container queries for components
Components adapt with container queries and container units such as `cqi`. Media queries are for modals, off-canvas menus, fixed-position surfaces, print, and reduced motion.
Example: auto-declare the parent with `:has(> &) { container-type: inline-size; }`.

### Size from scalable units
Priority is design tokens, then `ch` or `%`, then `em`, `lh`, and `rlh`, then container units. Use `rem` so browser font scaling works, and pixels only for borders and box-shadow.

### Keep spacing on the Tailwind scale
Use the 4px grid in `rem`, `gap-1` through `gap-16`. Start generous around `2.5rem`, move related elements closer until they group, then snap to the scale.

### Use three text sizes
`0.75rem` for captions, `0.875rem` for body and interface text, and `1.125rem` for headings. Hierarchy comes from weight and color: primary text at 90-100 percent lightness, secondary at 60-70, disabled at 40-50.

### Apply text polish
`text-wrap: balance` for headings, `text-wrap: pretty` for body copy, `antialiased` at the root, `tabular-nums` for numbers that change or compare, paragraphs at 55ch at most, the `…` character, and `&nbsp;` inside units such as `10&nbsp;MB`.

### Hold real content at every length
Every text container survives empty, short, and very long content with `truncate`, `line-clamp`, or `break-words`, and a flex child that truncates has `min-width: 0`. Dates, times, and numbers format through `Intl`.

## 4. Use tokens for color, surfaces, radius, and contrast

### Derive colors from OKLCH tokens
Use `var(--primary)`, `color-mix(in oklch, ...)`, and `oklch(from var(--primary) l c h / 50%)`. Generate palettes with 60 degree hue shifts. Dark and light pairs come from `light-dark()` with `color-scheme` set on `:root`.
Never: hardcoded colors in product CSS.

### Use gradients only as subtle texture
Tailwind version 4 interpolates in oklab, which avoids muddy midpoints. A noise overlay at about `0.03` opacity breaks digital smoothness.

### Pick a surface tier instead of inventing shadows
Use the tiers in `surfaces.md`: none, subtle, elevated, floating, and extruded. Every elevated tier is a `0 0 0 1px` ring, an ambient shadow, and a contact shadow, and the ring replaces the border.
Never: `z-index` without a shadow tier, an invented `box-shadow`, or a `border: 1px solid` surface boundary.

### Use one radius system
`--radius: 0.675rem`, with `calc(var(--radius) - 0.125rem)` for small elements and `calc(var(--radius) + 0.25rem)` for large containers. A nested rounded element's outer radius is its inner radius plus its padding.

### Make optical corrections where geometry lies
Icon-and-text buttons take less padding on the icon side, play triangles shift right, and large headings take `letter-spacing: -0.02em`.

### Check contrast with APCA
Body text reaches Lc 75, other text Lc 60, and large headings and interface elements Lc 45. Hover, active, and focus raise contrast.

## 5. Add motion only where state changes need it

Motion shows the User what changed. Durations, easing, and reduced motion live in `motion.md`, and CSS recipes in `transitions.md`.

### Animate state changes the User caused
Hover, press, and focus take 100-200ms, open, close, and swap 200-400ms, and route changes the View Transitions API. Entry uses `@starting-style`, and exit animates `display` with `transition-behavior: allow-discrete`.
Never: a fade-in on every section, motion that runs because the page scrolled, or animation on an interaction seen 100 or more times a day.

### Animate intrinsic size instead of scale
Resizing surfaces animate `width` and `height`, with `interpolate-size: allow-keywords` on `:root` so `auto` sizes tween.
Never: `transform: scale()` for resize, or `transition: all`.

## 6. Write the interface copy

- A button says what happens: "Save changes", never "Submit".
- An action keeps one name through the flow: "Publish" produces "Published".
- Name things the way the User knows them: "notifications", never "webhook config".
- An error says what happened and how to fix it, without apologizing. An empty state names its first action.
- Use sentence case, and no label above content that the content already explains.

## 7. Prove it the way the User sees it

### Walk the surface in a browser
Screenshot it at 1440, 768, and 390 pixels wide, open each screenshot, and walk every control with the keyboard alone. The build does not catch design regressions.

### Do the User's whole job on it, from start to end
A step you can do only because you built it, such as a press on something nothing marks as a button, is a defect.

### Put the screen in every state a User can reach, and look at each one
Point at a row, select it, open its menu, fill it with the longest real data, empty the list, and slow its data down. Two things drawn in one spot, a word cut in half, one person's words shown as another's, and a page that holds only a loading text are defects.

### Check interaction contracts and the checklist
Buttons, forms, navigation, feedback, empty states, and modals follow `interactable.md`. Answer every `checklist.md` item yes or no before reporting done. A styling edit inside the existing design answers only the items it touches.

## References (each solves one Problem)

- Bold mode needs a memorable visual direction → bold.md
- Design work needs a yes/no Verification pass → checklist.md
- User interface Affordances need interaction contracts → interactable.md
- Motion needs timing, easing, state, accessibility, and performance constants → motion.md
- Surfaces need elevation tiers and shadow recipes → surfaces.md
- State changes need CSS-first recipes → transitions.md
