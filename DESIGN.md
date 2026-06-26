---
name: Neon Pulse
colors:
  surface: '#0f1320'
  surface-dim: '#0f1320'
  surface-bright: '#353947'
  surface-container-lowest: '#0a0e1a'
  surface-container-low: '#171b28'
  surface-container: '#1b1f2d'
  surface-container-high: '#262937'
  surface-container-highest: '#313443'
  on-surface: '#dfe1f4'
  on-surface-variant: '#c4c5da'
  inverse-surface: '#dfe1f4'
  inverse-on-surface: '#2c303e'
  outline: '#8e8fa3'
  outline-variant: '#434657'
  surface-tint: '#b9c3ff'
  primary: '#b9c3ff'
  on-primary: '#00228a'
  primary-container: '#0047ff'
  on-primary-container: '#d4d9ff'
  inverse-primary: '#0046fa'
  secondary: '#a6e6ff'
  on-secondary: '#003543'
  secondary-container: '#14d1ff'
  on-secondary-container: '#00566b'
  tertiary: '#bac4f6'
  on-tertiary: '#232e56'
  tertiary-container: '#545e89'
  on-tertiary-container: '#d3daff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dde1ff'
  primary-fixed-dim: '#b9c3ff'
  on-primary-fixed: '#001257'
  on-primary-fixed-variant: '#0033c0'
  secondary-fixed: '#b7eaff'
  secondary-fixed-dim: '#4cd6ff'
  on-secondary-fixed: '#001f28'
  on-secondary-fixed-variant: '#004e60'
  tertiary-fixed: '#dce1ff'
  tertiary-fixed-dim: '#bac4f6'
  on-tertiary-fixed: '#0d1840'
  on-tertiary-fixed-variant: '#3a456e'
  background: '#0f1320'
  on-background: '#dfe1f4'
  surface-variant: '#313443'
  deep-midnight: '#02040F'
  cobalt-shadow: '#051139'
  electric-pulse: '#0047FF'
  cyan-glow: '#00D1FF'
  input-surface: '#010208'
  pure-white: '#FFFFFF'
typography:
  display-hero:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '900'
    lineHeight: '1.1'
    letterSpacing: 0.05em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  body-main:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: normal
  label-button:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  container-max: 1200px
---

## Brand & Style

The design system embodies a **Cinematic, High-Energy, and Premium** personality. It is built for a "nocturnal" fitness experience, targeting elite athletes and high-intensity enthusiasts who thrive in focused, moody environments. The UI moves away from traditional "friendly" fitness aesthetics, opting for a high-production, immersive feel that mimics a dark, neon-lit HIIT studio.

The visual style is a fusion of **Minimalism** and **Glassmorphism**, characterized by:
- **Nocturnal Depth:** Utilization of deep midnight backgrounds and layered surfaces.
- **Electric Energy:** High-contrast blue glows that simulate light sources emerging from the dark.
- **Cinematic Grit:** A subtle noise texture (15% opacity) applied globally to evoke the feel of film grain and studio atmosphere.
- **Geometric Precision:** Sharp typography and intentional letter-spacing to convey strength and authority.

## Colors

The color palette is a high-contrast, monochromatic blue scale. It relies on a "Low-Key" lighting strategy where hierarchy is defined by light emission rather than standard shadows.

- **Primary (Electric Pulse):** Used for primary actions, branding, and active states. It represents the core energy of the system.
- **Secondary (Cyan Glow):** An accent color used for high-visibility highlights, focus states, and the characteristic "pulse" glows.
- **Neutral (Deep Midnight):** The foundational background color, providing a near-black canvas for light to pop.
- **Tertiary (Cobalt Shadow):** Used for container surfaces and card backgrounds to create subtle layering against the deep midnight base.
- **Foreground:** Pure White is used exclusively for text and iconography to ensure maximum legibility against the dark backgrounds.

## Typography

Typography is used as a structural element to convey strength and intensity.

- **Display Hierarchy:** Large headings utilize **Montserrat** with ultra-heavy weights (900) and wide tracking. All hero-level headings must be in **Uppercase** to maximize the "strong gym" aesthetic.
- **Readability:** **Inter** is used for body copy to provide a neutral, utilitarian balance to the aggressive display faces.
- **Functional Labels:** Button text and UI labels use a condensed, bold Montserrat style with significant letter-spacing (0.1em) to ensure they feel intentional and "heavy" even at smaller scales.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model to maintain an "airy" but structured feel amidst the density of dark colors.

- **Grid:** A 12-column system is used for desktop, reflowing to 4 columns on mobile.
- **Rhythm:** An 8px base unit governs all internal component spacing and external margins.
- **Margins:** Large 24px gutters ensure that high-contrast elements have enough breathing room to avoid visual clutter.
- **Mobile Adaptivity:** For mobile screens, margins are reduced to 16px, and typography scales down according to the defined mobile-specific tokens. Display headers may break into multiple lines to maintain their massive font weight.

## Elevation & Depth

This design system rejects traditional drop shadows in favor of **Light-Source Simulation**. 

- **Tonal Layering:** Surfaces use tiers of `Cobalt Shadow` (secondary) over `Deep Midnight` (primary) to create depth.
- **Glassmorphism:** Cards and overlays utilize a `blur(10px)` backdrop filter combined with 60% opacity on the surface color.
- **Glows:** Interactive elements (like buttons) emit an `Electric Pulse` radial glow. On hover, apply a 15px-20px diffused blur of `Cyan Glow` (`#00D1FF`) to simulate light reflecting off a surface.
- **Atmospheric Gradients:** Subtle, low-opacity radial gradients of `Electric Pulse` should be placed behind key content sections to mimic foggy lighting in a dark room.

## Shapes

The shape language is **Sharp and Professional**. It avoids overly rounded or "friendly" corners to maintain a serious, high-performance tone.

- **Standard Radius:** 4px (`rounded-sm`) is the default for buttons, inputs, and minor UI elements.
- **Container Radius:** Cards may use up to 8px (`rounded-lg`) to provide a subtle distinction from smaller interactive components.
- **Border Treatment:** Borders are thin (1px) and often use low-opacity accents (`rgba(0, 209, 255, 0.2)`) to define edges without breaking the nocturnal flow.

## Components

- **Buttons:**
    - **Primary:** Filled with `Electric Pulse`, sharp 4px corners, white uppercase text. No border. On hover, trigger a `Cyan Glow` outer glow.
    - **Secondary/Outline:** 2px solid `Cyan Glow` border, transparent background, uppercase text.
- **Chips:** Small, all-caps labels with a `Cobalt Shadow` background and a 1px `Cyan Glow` border at 20% opacity.
- **Inputs:** A "Bottom-Border Only" style. 2px solid `Electric Pulse` bottom border, `Input Surface` background. On focus, the border transitions to `Cyan Glow` with a subtle vertical glow bleed.
- **Cards:** Semi-transparent `Cobalt Shadow` (60%) with a `blur(10px)` backdrop. 1px solid border at `rgba(0, 209, 255, 0.2)`.
- **Iconography:** Use a 3.61px stroke weight with `round` caps (as seen in the menu icon) for high legibility and a bold, technical feel. All icons must be `Pure White`.
- **Imagery:** Apply a grayscale filter with a subtle blue overlay (`Electric Pulse` at 30% multiply/overlay) to all photography to ensure it matches the cinematic "Neon Pulse" aesthetic.