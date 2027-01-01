# Seed Bin Monitoring Dashboard

**Making the state of a physical seed bin readable at a glance**

| | |
|---|---|
| **Project** | Design challenge from SensorStack.ai |
| **Role** | Sole designer and front-end developer |
| **Timeline** | 3–4 days for the original submission, then about a week revisiting it |
| **Tools** | Figma, Stark, HTML, CSS, JavaScript, AI-assisted early layout exploration |
| **Links** | [Live widget demo](https://hancher626.github.io/seed-bin-widget/) · [Code on GitHub](https://github.com/hancher626/seed-bin-widget) |

---

## Overview

SensorStack.ai monitors seed bins with sensors that report fill level, temperature, humidity, and CO₂. Their current interface works, but it relies on plain numbers and line charts. The challenge was to design a more intuitive way to see the state of each bin.

This project happened in two phases. First, I designed and submitted a dashboard. Later, while preparing my portfolio, I went back to the original brief, found what I had missed, and finished the work, including a working front-end version of the fill widget.

## The challenge

The brief asked one core question. **How can a screen make the state of a physical seed bin instantly understandable?**

The centerpiece was a fill-level widget. A user should be able to tell how full a bin is before reading the percentage. The widget had to work in four states (18%, 68%, 94%, and no recent data) and fit into a dashboard that shows several bins at once.

---

## Phase 1: The original submission

### What I designed from

The challenge didn't include user research, so I worked from two sources.

**The brief.** It described the data each bin reports, the problems with the current interface, and what the team cared about most, including immediate readability, clear hierarchy, and a design system that could scale.

**My internship.** As a backend intern at SensorStack, I worked on automated PDF reports that turn fill-level sensor data into summaries for a campus waste-management team, and I checked physical sensors on site. I also fixed a time-zone bug that made a report show the wrong date range and data that didn't match the sensor logs. Until it was fixed, the team couldn't rely on the report. Having seen how quickly bad data breaks trust in a tool, I wanted this dashboard to be clear about which data is fresh and which isn't.

From these, I built a proto-persona of Mark, a farm supervisor who manages several seed bins, checks the dashboard from an office desktop, and wants to spot problem bins without inspecting each one on site.

![Brief summary and proto-persona](Images/brief-persona.png)

### Design goals

1. **Risk-first:** bins that need action appear at the top and stand out, while normal bins step back.
2. **Zero learning curve:** a bin illustration shows fill level directly, with no charts to interpret.
3. **Glanceable:** every card uses the same layout, so users always look in the same spot.
4. **Scalable:** adding a new bin is a data swap, not a redesign.

### Structure and layout

I organized the page into four layers of priority. From top to bottom, there is a header with overall sensor status, a title with a summary card (active bins, average fill, alerts), a Need Attention section, and a full list of all bins.

I used an AI tool to generate a first-pass layout, then reworked it around the risk-first goal. The biggest change was where the bin with no data belonged. The AI draft put it into Need Attention. I moved it out. A bin without data has no grain condition anyone can act on, and mixing it in would dilute the one section meant for real risks.

![Information architecture and low-fidelity wireframe](Images/ia-wireframe.png)

### Key decisions

**Show what's wrong, not just that something is wrong.** A bin turns WATCH when any reading crosses its threshold, and only the out-of-range readings are highlighted. A supervisor can tell right away whether a bin has a spoilage problem, a capacity problem, or both.

These are the alert rules, using illustrative values for this concept.

- Temp above 80°F
- Humidity above 70%
- CO₂ above 1,500 ppm
- Fill at 90% or higher, a signal to unload before the bin overfills

I chose not to flag low fill. In typical grain storage, bins are filled at harvest and emptied gradually over the following months, so low fill is usually expected rather than urgent.

**Separate grain problems from data problems.** Need Attention only shows bins where the grain itself is at risk. Sensor and connection issues appear in the header instead ("3 of 4 bins online"). WATCH bins also stay in the All Bins list, so the full list is always complete.

**Be honest about stale data.** A bin without recent readings shows "NO DATA" and how long ago its last reading arrived. The average fill in the summary card also leaves out bins with no data, so a silent sensor doesn't drag the number down.

### What I submitted

I sent the team the dashboard view. Looking back, that covered only part of what the brief asked for.

---

## Phase 2: Revisiting the work

When I started building my portfolio, I reread the brief line by line and compared it with my submission. Several pieces were missing, including quick concepts for the widget, the 68% state, an individual bin view, and a working front-end version. I decided to finish what I could and be clear about what came later.

### Exploring alternatives

The brief asked for two or three quick concepts before a final widget. I sketched two alternatives in grayscale and compared them with the bin illustration.

![Three fill widget concepts](Images/concepts.png)

- **Ring gauge:** compact and familiar from battery and fitness apps, but abstract. It shows a percentage, not a bin, so users still have to read the number.
- **Level tube:** fill rises vertically like grain in a real bin, and tick marks make the alert line easy to spot. But it looks like a thermometer, which could be confused with the temperature reading on the same card.
- **Bin illustration (selected):** recognizable as a seed bin at a glance, and the fill height reads before the number.

I didn't throw the level tube away completely. Its tick mark was a good idea, so I added one to the final bin to show where the 90% alert line sits.

### Completing the four states

My original submission had 18%, 94%, and no data, but not 68%. This state turned out to matter more than I expected. At 18% and 68%, the bin is the same green, so the only way to tell them apart is the fill height. Putting them side by side is what proves the illustration communicates fill level on its own, without relying on color.

![Fill widget in all four states](Images/Grain.png)

### Making it accessible

I ran the dashboard through Stark against WCAG 2.2 AA and it found 16 issues. Instead of fixing them one by one, I grouped them by color pair and found they came from a few causes. Badge text was too light on its background, and some secondary text used 80–85% opacity, which quietly lowered its contrast.

I rebuilt the color system so every text color meets 4.5:1 and every meaningful graphic meets 3:1, while keeping the warm, earthy palette. I also replaced opacity with a dedicated secondary text color. Stark still flagged one label, so I checked it by hand. The tool had misread the background, and the real contrast passes.

Reviewing the result, I noticed a problem the tool couldn't catch. The empty part of a nearly full bin was almost the same color as the card, at a 1.1:1 ratio, so a 94% bin could look completely full. I added an outline around each bin so its edge stays visible in every state, without changing any fill colors.

![Color system before](Images/color-before.png)
![Color system after](Images/color-after.png)

### A label rule found through testing

While testing the widget in code, I set a bin to 45% and the percentage landed right on the fill line, half on light green and half on dark green. It was hard to read. My four static states happened to avoid this spot, but any animation would pass through it.

So I made the label follow the fill line. Below 40%, it sits 8px above the fill in dark text. At 40% and above, it moves 8px inside the fill in white text. The label never sits across two colors, at any value.

### Tightening the component system

I also restructured my Figma components. Fill level became a variant property instead of a text property, because it changes the fill height, not just the number. The "90%" label next to the tick mark became a boolean property, so it can show on the standalone widget and stay hidden on crowded dashboard cards.

### From Figma to code

The brief asked for a working front-end version of the final widget, so I built one with HTML, CSS, and JavaScript.

- **Same design tokens:** CSS variables use the same names as my Figma color styles, so the design system carries straight into the code.
- **One source of truth:** each bin needs only one value. The script uses it to update the fill height, label position, color state, caption, and screen reader value.
- **Accessible by default:** each bin uses `role="meter"`, so screen readers can announce its fill level. Decorative parts like the roof are hidden from them.
- **Motion with meaning:** when a new value arrives, the grain rises smoothly and the number counts along with it. The color changes at the exact moment the fill crosses the 90% line, not before.
- **Respecting user settings:** if someone turns on "Reduce motion," the widget skips the animation and shows the new value right away.
- **A slider to try it:** the demo includes a slider for changing one bin's fill level. It updates instantly with no animation, because the user's own dragging is already the motion.

---

## Final design

![Final dashboard](Images/dashboard-final.png)

## What's next

1. An individual bin view with historical temp, humidity, and CO₂ trends and an alert log. The brief asked for this, and it's the next piece I'm building.
2. A hover hint on the tick mark that explains the 90% alert line
3. A responsive layout, since supervisors may check bins on their phones
4. Email or SMS alerts when a bin enters WATCH
5. Custom alert thresholds per bin, including optional low-inventory alerts

To validate the design, I'd start with a simple test. I would show real farm supervisors the dashboard for five seconds, then ask them which bin needs action and why. If they can answer both, the core goal is working.

## Reflection

Two lessons stayed with me. First, every visual state needs a rule behind it. Choosing a color for WATCH was easy. Deciding exactly when a bin becomes WATCH, and where a label should sit at every possible value, took most of the thinking. Second, going back to the brief after submitting showed me how much I had missed. Revisiting the work wasn't just about filling gaps. Testing it in code exposed problems I never would have seen in a static mockup.
