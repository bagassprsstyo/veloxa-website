# rythimapp-reference DESIGN.md

> Auto-generated design system — reverse-engineered via static analysis by skillui.
> Frameworks: None detected
> Colors: 18 · Fonts: 3 · Components: 0
> Icon library: not detected · State: not detected
> Primary theme: light · Dark mode toggle: no · Motion: expressive

## Visual Reference

**Match this design exactly** — study colors, fonts, spacing, and component shapes before writing any UI code.

![rythimapp-reference Homepage](../screenshots/homepage.png)

---

## 1. Visual Theme & Atmosphere

This is a **light-themed** interface with a cool, approachable feel. The light background emphasizes content clarity. Typography pairs **Inter** for display/headings with **Space Grotesk** for body text, creating clear visual hierarchy through type contrast. Spacing follows a **4px base grid** (compact density), with scale: 2, 4, 6, 8, 10, 12, 14, 16px. The accent color **#39ff88** anchors interactive elements (buttons, links, focus rings). Motion is expressive — spring physics, layout animations, and staggered reveals are part of the visual language.

---

## 2. Color Palette & Roles

| Token | Hex | Role | Use |
|---|---|---|---|
| background | `#f3f1ff` | background | Page background, darkest surface |
| surface | `#ffffff` | surface | Card and panel backgrounds |
| surface | `#eefff4` | surface | Card and panel backgrounds |
| theme-color | `#0b0b12` | text-primary | Headings and body text |
| text-dim | `#4a4a47` | text-muted | Captions, placeholders, secondary info |
| text-muted | `#8a877e` | text-muted | Captions, placeholders, secondary info |
| fg-muted | `#8a889a` | text-muted | Captions, placeholders, secondary info |
| border | `#2a2a3a` | border | Dividers, card borders, outlines |
| accent-1 | `#39ff88` | accent | CTAs, links, focus rings, active states |
| accent-2 | `#ff4d2e` | accent | CTAs, links, focus rings, active states |
| accent-3 | `#6b5ce7` | accent | CTAs, links, focus rings, active states |
| accent | `#ff4d8d` | accent | CTAs, links, focus rings, active states |
| danger | `#ffb4a6` | danger | Error states, destructive actions |
| warning | `#fff8ec` | warning | Warning states, caution indicators |
| info | `#7cf0ff` | info | Informational highlights |
| unknown | `#7c6cf0` | unknown | Palette color |
| unknown | `#000000` | unknown | Palette color |
| unknown | `#ff5050` | unknown | Palette color |

### CSS Variable Tokens

```css
--accent-1: #39ff88;
--accent-2: #ff4d2e;
--accent-3: #6b5ce7;
--text-muted: #8a877e;
--border: 3px solid var(--ink);
--border-thick: 4px solid var(--ink);
--fg-muted: #8a889a;
--accent: #39ff88;
--accent-soft: #39ff881f;
```


---

## 3. Typography Rules

**Font Stack:**
- **Space Grotesk** — Heading 1, Heading 2, Heading 3
- **Inter** — Body, Caption
- **JetBrains Mono** — Code

**Font Sources:**

```css
@font-face {
  font-family: "Inter";
  src: url("https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfMZg.ttf") format("truetype");
  font-weight: 400;
}
@font-face {
  font-family: "Inter";
  src: url("https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZg.ttf") format("truetype");
  font-weight: 700;
}
@font-face {
  font-family: "JetBrains Mono";
  src: url("https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKxjPQ.ttf") format("truetype");
  font-weight: 400;
}
@font-face {
  font-family: "JetBrains Mono";
  src: url("https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8L6tjPQ.ttf") format("truetype");
  font-weight: 700;
}
@font-face {
  font-family: "Space Grotesk";
  src: url("https://fonts.gstatic.com/s/spacegrotesk/v22/V8mQoQDjQSkFtoMM3T6r8E7mF71Q-gOoraIAEj4PVksj.ttf") format("truetype");
  font-weight: 700;
}
```

| Role | Font | Size | Weight |
|---|---|---|---|
| Heading 1 | Space Grotesk | clamp(2.6rem,7vw,5rem) | 700 |
| Heading 2 | Space Grotesk | clamp(2rem,4vw,2.8rem) | 700 |
| Heading 3 | Space Grotesk | clamp(1.9rem,4vw,2.8rem) | 700 |
| Body | Inter | .9rem | 400 |
| Caption | Inter | .95rem | 400 |
| Code | JetBrains Mono | 14px | 400 |

**Typographic Rules:**
- Limit to 3 font families max per screen
- Use **Space Grotesk** for body/UI text, **Inter** for display/headings
- Maintain consistent hierarchy: no more than 3-4 font sizes per screen
- Headings use bold (600-700), body uses regular (400)
- Line height: 1.5 for body text, 1.2 for headings
- Use color and opacity for secondary hierarchy, not additional font sizes


---

## 4. Component Stylings

No components detected. Scan `src/components/` or `components/` to populate this section.

---

## 5. Layout Principles

- **Base spacing unit:** 4px
- **Spacing scale:** 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24
- **Border radius:** 6px, 8px, 10px, 11px, 12px, 14px, 18px, 999px
- **Max content width:** 1140px

**Spacing as Meaning:**
| Spacing | Use |
|---|---|
| 4-8px | Tight: related items within a group |
| 12-16px | Medium: between groups |
| 24-32px | Wide: between sections |
| 48px+ | Vast: major section breaks |


---

## 6. Depth & Elevation

### Flat — subtle depth hints

- `2px 2px 0 0 var(--ink)`

### Raised — cards, buttons, interactive elements

- `0 0#39ff8899`
- `0 0#39ff8800`
- `var(--shadow-lg)`

### Floating — dropdowns, popovers, modals

- `0 0 0 10px #39ff8800`

### Overlay — full-screen overlays, top-level dialogs

- `0 0 24px #39ff8859`
- `0 8px 30px #39ff8840`
- `0 12px 40px #39ff8866`

### Z-Index Scale

`0, 1, 50, 100, 200`



---

## 7. Animation & Motion

This project uses **expressive motion**. Animations are an integral part of the experience.

### CSS Animations

- `@keyframes fa-beat`
- `@keyframes fa-bounce`
- `@keyframes fa-fade`
- `@keyframes fa-beat-fade`
- `@keyframes fa-flip`
- `@keyframes fa-shake`
- `@keyframes fa-spin`
- `@keyframes orb-float`

### Motion Guidelines

- Duration: 150-300ms for micro-interactions, 300-500ms for page transitions
- Easing: `ease-out` for enters, `ease-in` for exits
- Always respect `prefers-reduced-motion`


---

## 8. Do's and Don'ts

### Do's

- Use `#39ff88` for interactive elements (buttons, links, focus rings)
- Use `#f3f1ff` as the primary page background
- Pair **Space Grotesk** (body) with **Inter** (display) — these are the only allowed fonts
- Follow the **4px** spacing grid for all margins, padding, and gaps
- Use the defined shadow tokens for elevation — see Section 6
- Use border-radius from the scale: 6px, 8px, 10px, 11px, 12px

### Don'ts

- Don't introduce colors outside this palette — extend the design tokens first
- Don't introduce additional font families beyond Space Grotesk and Inter and JetBrains Mono
- Don't use arbitrary spacing values — stick to multiples of 4px
- Don't create custom box-shadow values outside the system tokens
- Don't use arbitrary border-radius values — pick from the defined scale
- Don't use backdrop-blur or blur effects

### Anti-Patterns (detected from codebase)

- No blur or backdrop-blur effects
- No zebra striping on tables/lists


---

## 9. Responsive Behavior

No breakpoints detected. Consider adding responsive breakpoints to the design system.

---

## 10. Agent Prompt Guide

Use these as starting points when building new UI:

### Build a Card

```
Background: #ffffff
Border: 1px solid #2a2a3a
Radius: 12px
Padding: 16px
Font: Space Grotesk
Use shadow tokens from Section 6.
```

### Build a Button

```
Primary: bg #39ff88, text white
Ghost: bg transparent, border #2a2a3a
Padding: 8px 16px
Radius: 12px
Hover: opacity 0.9 or lighter shade
Focus: ring with #39ff88
```

### Build a Page Layout

```
Background: #f3f1ff
Max-width: 1140px, centered
Grid: 4px base
Responsive: mobile-first, breakpoints from Section 9
```

### Build a Stats Card

```
Surface: #ffffff
Label: #4a4a47 (muted, 12px, uppercase)
Value: #0b0b12 (primary, 24-32px, bold)
Status: use success/warning/danger from Section 2
```

### Build a Form

```
Input bg: #f3f1ff
Input border: 1px solid #2a2a3a
Focus: border-color #39ff88
Label: #4a4a47 12px
Spacing: 16px between fields
Radius: 12px
```

### General Component

```
1. Read DESIGN.md Sections 2-6 for tokens
2. Colors: only from palette
3. Font: Space Grotesk, type scale from Section 3
4. Spacing: 4px grid
5. Components: match patterns from Section 4
6. Elevation: shadow tokens
```
