# Seed Bin Fill Widget

A web component that shows how full a seed bin is at a glance, before you even read the number.

**Live demo:** https://hancher626.github.io/seed-bin-widget/

This widget is part of my Seed Bin Monitoring Dashboard project, a design challenge from SensorStack.ai. I designed it in Figma and built it with HTML, CSS, and JavaScript. All data is mock data.

## Features

- **Bin illustration:** the fill height shows the fill level, so users can read it without the number.
- **Four states:** low (18%), mid (68%), near full (94%), and no recent data.
- **Smart label:** the percentage follows the fill line. Below 40%, it sits above the fill in dark text. At 40% and above, it moves inside the fill in white text, so it never sits across two colors.
- **Watch alert:** the bin turns orange at 90%. A tick mark on the side shows where the alert line is.
- **Motion with meaning:** when a new value arrives, the grain rises or falls smoothly and the number counts along with it. Colors change at the exact moment the fill crosses a threshold.
- **Reduced motion:** if a user turns on "Reduce motion" in their system settings, the widget skips the animation and shows the new value right away.
- **Accessibility:** each bin uses `role="meter"` so screen readers can announce its fill level. All text meets WCAG 2.2 AA contrast.

## How it works

Each bin needs only one value.

```html
<div class="bin show-threshold" data-fill="68" data-name="Bin D" ...>
```

`script.js` reads `data-fill` and updates everything else from it. That includes the fill height, the label text and position, the color state, the screen reader value, and the caption. Changing one number updates the whole widget.

Colors and sizes live in CSS variables at the top of `styles.css`. Their names match the color styles in my Figma file, so the design system and the code stay in sync.

## Try it

Open the live demo and drag the slider to change Bin D's fill level. Watch the label move into the fill at 40% and the bin turn orange at 90%.

To run it on your own computer, download the files and open `index.html` in a browser. No setup is needed.

## Files

- `index.html` holds the structure of the bins and the demo slider.
- `styles.css` holds design tokens, the bin shapes, and the states.
- `script.js` holds the logic for rendering, animation, and the slider.

## Settings

You can change these values at the top of `script.js`.

| Setting | Default | What it does |
|---|---|---|
| `LABEL_INSIDE_THRESHOLD` | 40 | Fill level where the label moves inside the fill |
| `FILL_WATCH_THRESHOLD` | 90 | Fill level where the bin turns orange |
| `FILL_ANIMATION_MS` | 700 | Length of the fill animation in milliseconds |

The tick mark and its label update automatically when you change the watch threshold.

---

Designed and built by Hanchi (Owen) Zhang.
